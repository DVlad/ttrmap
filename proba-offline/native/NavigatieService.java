package com.ttr.map.proba;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.media.AudioManager;
import android.media.ToneGenerator;
import android.os.BatteryManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import androidx.core.content.ContextCompat;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Ține GPS-ul pornit cu ecranul stins, scrie urma pe disc și dă alarma când ieși de pe traseu.
 *
 * Alarma se hotărăște aici, nu în pagină: cu ecranul stins, Android încetinește sau oprește WebView-ul.
 */
public class NavigatieService extends Service implements LocationListener {

    interface Ascultator {
        void pozitie(double[] p);
        void oprit(String motiv);
    }

    private static final String CANAL_MERS = "mers";
    private static final String CANAL_ALERTE = "alerte";
    private static final String OPRESTE = "opreste";
    private static final int ID_MERS = 1;
    private static final int ID_ALERTA = 2;
    private static final int ID_EVENIMENT = 3;

    static volatile Ascultator ascultator;
    static volatile boolean activ;
    static volatile int baterieInceput = -1;
    /** Lista schimbată de pagină în timpul turei. Serviciul o ia la următoarea poziție. */
    static volatile JSONArray evenimenteNoi;
    /** Fiecare poziție: lon, lat, precizie, viteză (m/s, -1 = lipsă), azimut (-1 = lipsă), ora (ms). */
    static final List<double[]> urma = new ArrayList<>();

    private final Handler ceas = new Handler(Looper.getMainLooper());
    private LocationManager gps;
    private PowerManager.WakeLock treaz;
    private TextToSpeech voce;
    private boolean voceGata;
    private Urmarire traseu;
    private Apropiere apropiere = new Apropiere();
    private JSONObject optiuni = new JSONObject();
    private double simulare;
    private double mers;
    private boolean eraAfara;
    private boolean anuntatSosirea;
    private long ultimaAlarma;
    private int alarme;
    private long ultimaNotificare;

    static File dosar(Context c) {
        File d = new File(c.getFilesDir(), "navigatie");
        d.mkdirs();
        return d;
    }

    static int baterie(Context c) {
        BatteryManager b = (BatteryManager) c.getSystemService(Context.BATTERY_SERVICE);
        return b == null ? -1 : b.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY);
    }

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent != null && OPRESTE.equals(intent.getAction())) {
            opreste("notificare");
            return START_NOT_STICKY;
        }
        boolean reluat = intent == null;
        try {
            citesteTraseul();
            canale();
            boolean areGps = ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED;
            if (!areGps) throw new SecurityException("fără acces la locație");
            ServiceCompat.startForeground(
                this, ID_MERS, notificare("Caut sateliți"),
                Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION : 0
            );
        } catch (IOException | JSONException | RuntimeException e) {
            opreste(String.valueOf(e.getMessage()));
            return START_NOT_STICKY;
        }
        if (activ && !reluat) curata();
        synchronized (urma) {
            urma.clear();
            if (reluat) citesteUrma();
        }
        if (reluat && !urma.isEmpty()) {
            double[] u = urma.get(urma.size() - 1);
            traseu.pozitie(u[0], u[1], u[2]);
            mers = traseu.parcurs;
            // Abia acum știm unde ești: ce ai raportat aici înainte de repornire nu se anunță din nou.
            apropiere = new Apropiere();
            apropiere.pune(traseu, evenimente(optiuni.optJSONArray("evenimente")), true);
        }
        if (!reluat || baterieInceput < 0) baterieInceput = baterie(this);
        activ = true;
        PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
        treaz = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "ttrharta:navigatie");
        treaz.acquire(16 * 60 * 60 * 1000L);
        if (optiuni.optBoolean("voce")) {
            voce = new TextToSpeech(this, (stare) -> {
                if (stare != TextToSpeech.SUCCESS || voce == null) return;
                int r = voce.setLanguage(new Locale("ro", "RO"));
                voceGata = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            });
        }
        if (simulare > 0 && traseu.areTraseu()) {
            ceas.post(pas);
        } else {
            gps = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
            try {
                gps.requestLocationUpdates(LocationManager.GPS_PROVIDER, optiuni.optLong("interval", 3000), 0f, this, Looper.getMainLooper());
            } catch (SecurityException | IllegalArgumentException e) {
                opreste("GPS-ul nu e disponibil");
                return START_NOT_STICKY;
            }
        }
        return START_STICKY;
    }

    private final Runnable pas = new Runnable() {
        @Override
        public void run() {
            if (!activ) return;
            mers = Math.min(traseu.lungime, mers + simulare);
            double[] p = traseu.simulat(mers);
            primeste(new double[] { p[0], p[1], 6, simulare, -1, System.currentTimeMillis() });
            if (activ && mers < traseu.lungime) ceas.postDelayed(this, 1000);
        }
    };

    private void citesteTraseul() throws IOException, JSONException {
        // Înainte de citire: o listă venită de acum încolo e mai nouă decât fișierul.
        evenimenteNoi = null;
        optiuni = new JSONObject(citeste(new File(dosar(this), "traseu.json")));
        JSONArray p = optiuni.getJSONArray("puncte");
        double[] lon = new double[p.length() / 2];
        double[] lat = new double[lon.length];
        for (int i = 0; i < lon.length; i++) {
            lon[i] = p.getDouble(i * 2);
            lat[i] = p.getDouble(i * 2 + 1);
        }
        traseu = new Urmarire(lon, lat, optiuni.optDouble("prag", 50));
        apropiere = new Apropiere();
        apropiere.pune(traseu, evenimente(optiuni.optJSONArray("evenimente")), false);
        simulare = optiuni.optDouble("simulare", 0);
        mers = 0;
        eraAfara = false;
        anuntatSosirea = false;
        alarme = 0;
        ultimaNotificare = 0;
    }

    private static List<Apropiere.Eveniment> evenimente(JSONArray a) {
        List<Apropiere.Eveniment> l = new ArrayList<>();
        for (int i = 0; a != null && i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o != null) l.add(new Apropiere.Eveniment(o.optString("id"), o.optDouble("lon"), o.optDouble("lat"), o.optString("nume"), o.optString("nota"), o.optBoolean("meu")));
        }
        return l;
    }

    private void citesteUrma() {
        try (BufferedReader r = new BufferedReader(new FileReader(new File(dosar(this), "urma.csv")))) {
            for (String l; (l = r.readLine()) != null; ) {
                String[] c = l.split(",");
                if (c.length != 6) continue;
                double[] p = new double[6];
                for (int i = 0; i < 6; i++) p[i] = Double.parseDouble(c[i]);
                urma.add(p);
            }
        } catch (IOException | NumberFormatException e) {
            // Un rând scris pe jumătate la oprirea forțată: păstrăm ce s-a citit până la el.
        }
    }

    @Override
    public void onLocationChanged(Location l) {
        primeste(new double[] {
            l.getLongitude(), l.getLatitude(), l.hasAccuracy() ? l.getAccuracy() : 999,
            l.hasSpeed() ? l.getSpeed() : -1, l.hasBearing() ? l.getBearing() : -1, l.getTime(),
        });
    }

    // Pe Android mai vechi de 11, lipsa acestor metode ar opri aplicația.
    @Override public void onProviderEnabled(String provider) {}
    @Override public void onStatusChanged(String provider, int status, Bundle extras) {}
    @Override public void onProviderDisabled(String provider) {
        alerta("GPS-ul e oprit", "Pornește locația ca să continui navigarea.", true);
    }

    private void primeste(double[] p) {
        synchronized (urma) {
            urma.add(p);
        }
        try (FileWriter w = new FileWriter(new File(dosar(this), "urma.csv"), true)) {
            w.write(String.format(Locale.ROOT, "%.6f,%.6f,%.1f,%.2f,%.1f,%.0f\n", p[0], p[1], p[2], p[3], p[4], p[5]));
        } catch (IOException e) {
            // Discul plin nu trebuie să oprească alarma; urma rămâne în memorie.
        }
        if (traseu.areTraseu()) {
            traseu.pozitie(p[0], p[1], p[2]);
            hotaraste();
        }
        JSONArray noi = evenimenteNoi;
        if (noi != null) {
            evenimenteNoi = null;
            apropiere.pune(traseu, evenimente(noi), true);
        }
        if (p[2] <= 60) {
            Apropiere.Anunt a = apropiere.verifica(traseu, p[0], p[1]);
            if (a != null) alerta(a.metri < 20 ? a.e.nume + " aici" : a.e.nume + " la " + a.metri + " m", a.e.nota.isEmpty() ? "Raportat pe traseu." : a.e.nota, ID_EVENIMENT, true);
        }
        long acum = SystemClock.elapsedRealtime();
        if (acum - ultimaNotificare > 10000) {
            ultimaNotificare = acum;
            String t = !traseu.areTraseu() ? "Înregistrez tura"
                : traseu.afara ? "Ești în afara traseului"
                : String.format(new Locale("ro"), "Mai ai %.1f km", (traseu.lungime - traseu.parcurs) / 1000);
            manager().notify(ID_MERS, notificare(t));
        }
        Ascultator asculta = ascultator;
        if (asculta != null) asculta.pozitie(p);
    }

    private void hotaraste() {
        long acum = SystemClock.elapsedRealtime();
        if (traseu.afara) {
            // Trei alarme la două minute distanță, apoi tăcere: poate ai ieșit intenționat.
            if (!eraAfara || (alarme < 3 && acum - ultimaAlarma > 120000)) {
                alarme = eraAfara ? alarme + 1 : 1;
                ultimaAlarma = acum;
                alerta("Ai ieșit de pe traseu", "Ești la " + Math.round(traseu.abatere) + " m de el.", true);
            }
        } else if (eraAfara) {
            manager().cancel(ID_ALERTA);
            alerta("Ai revenit pe traseu", null, false);
        }
        eraAfara = traseu.afara;
        if (traseu.ajuns() && !anuntatSosirea) {
            anuntatSosirea = true;
            alerta("Ai ajuns", "Ai terminat traseul.", false);
        }
    }

    private void alerta(String titlu, String text, boolean tare) {
        alerta(titlu, text, ID_ALERTA, tare);
    }

    private void alerta(String titlu, String text, int id, boolean tare) {
        if (text != null) {
            manager().notify(id, new NotificationCompat.Builder(this, CANAL_ALERTE)
                .setSmallIcon(android.R.drawable.ic_dialog_map).setContentTitle(titlu).setContentText(text)
                .setPriority(NotificationCompat.PRIORITY_HIGH).setAutoCancel(true).setContentIntent(deschide()).build());
        }
        if (optiuni.optBoolean("vibratii", true)) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            long[] ritm = tare ? new long[] { 0, 500, 200, 500, 200, 500 } : new long[] { 0, 200 };
            if (v != null && Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(ritm, -1));
            else if (v != null) v.vibrate(ritm, -1);
        }
        if (optiuni.optBoolean("sunet", true)) {
            try {
                ToneGenerator t = new ToneGenerator(AudioManager.STREAM_ALARM, 90);
                t.startTone(tare ? ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD : ToneGenerator.TONE_PROP_ACK, tare ? 1200 : 300);
                ceas.postDelayed(t::release, 1500);
            } catch (RuntimeException e) {
                // Unele telefoane refuză tonul când altă aplicație ține sunetul. Vibrația rămâne.
            }
        }
        if (voceGata && voce != null) {
            ceas.postDelayed(() -> { if (voce != null) voce.speak(text == null ? titlu : titlu + ". " + text, TextToSpeech.QUEUE_FLUSH, null, "alerta"); }, 1300);
        }
    }

    private NotificationManager manager() {
        return (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
    }

    private void canale() {
        if (Build.VERSION.SDK_INT < 26) return;
        manager().createNotificationChannel(new NotificationChannel(CANAL_MERS, "Navigare în curs", NotificationManager.IMPORTANCE_LOW));
        NotificationChannel a = new NotificationChannel(CANAL_ALERTE, "Alerte de traseu", NotificationManager.IMPORTANCE_HIGH);
        // Sunetul și vibrația le dăm noi, după setările din aplicație.
        a.setSound(null, null);
        a.enableVibration(false);
        a.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        manager().createNotificationChannel(a);
    }

    private PendingIntent deschide() {
        return PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    private Notification notificare(String text) {
        PendingIntent stop = PendingIntent.getService(this, 1, new Intent(this, NavigatieService.class).setAction(OPRESTE), PendingIntent.FLAG_IMMUTABLE);
        String nume = optiuni.optString("nume", "");
        return new NotificationCompat.Builder(this, CANAL_MERS)
            .setSmallIcon(android.R.drawable.ic_menu_mylocation).setContentTitle(nume.isEmpty() ? "Tură în curs" : nume).setContentText(text)
            .setOngoing(true).setOnlyAlertOnce(true).setContentIntent(deschide()).addAction(0, "Oprește", stop)
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE).build();
    }

    private void curata() {
        ceas.removeCallbacksAndMessages(null);
        if (gps != null) gps.removeUpdates(this);
        gps = null;
        if (treaz != null && treaz.isHeld()) treaz.release();
        treaz = null;
        if (voce != null) voce.shutdown();
        voce = null;
        voceGata = false;
    }

    private void opreste(String motiv) {
        boolean era = activ;
        activ = false;
        curata();
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE);
        stopSelf();
        Ascultator a = ascultator;
        if (a != null && (era || !"notificare".equals(motiv))) a.oprit(motiv);
    }

    @Override
    public void onDestroy() {
        activ = false;
        curata();
        super.onDestroy();
    }

    static String citeste(File f) throws IOException {
        StringBuilder s = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new FileReader(f))) {
            for (String l; (l = r.readLine()) != null; ) s.append(l);
        }
        return s.toString();
    }

    static void scrie(File f, String text) throws IOException {
        // Dintr-o mișcare: serviciul poate citi fișierul chiar acum, iar o oprire la mijloc nu îl strică.
        File nou = new File(f.getPath() + ".nou");
        try (RandomAccessFile r = new RandomAccessFile(nou, "rw")) {
            r.setLength(0);
            r.write(text.getBytes(StandardCharsets.UTF_8));
        }
        if (!nou.renameTo(f)) throw new IOException("Nu pot scrie " + f.getName());
    }
}
