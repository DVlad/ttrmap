package com.ttr.map.proba;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.pm.PackageManager;
import android.content.pm.ServiceInfo;
import android.hardware.Sensor;
import android.hardware.SensorManager;
import android.hardware.TriggerEvent;
import android.hardware.TriggerEventListener;
import android.location.Location;
import android.location.LocationListener;
import android.location.LocationManager;
import android.media.AudioAttributes;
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
import android.os.VibrationAttributes;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;
import androidx.core.content.ContextCompat;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.InputStream;
import java.io.RandomAccessFile;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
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
    static final String CANAL_ALERTE = "alerte";
    private static final String OPRESTE = "opreste";
    static final String CONTINUA = "continua";
    static final String PROBA = "proba";
    private static final int ID_MERS = 1;
    private static final int ID_ALERTA = 2;
    private static final int ID_EVENIMENT = 3;
    private static final int ID_GPS = 4;
    private static final int ID_INTERSECTIE = 5;
    private static final long O_ORA = 60 * 60 * 1000L;

    static volatile Ascultator ascultator;
    static volatile boolean activ;
    /** Pagina arată singură intersecția; notificarea ar acoperi-o. */
    static volatile boolean paginaSeVede;
    static volatile int baterieInceput = -1;
    /** Lista schimbată de pagină în timpul turei. Serviciul o ia la următoarea poziție. */
    static volatile JSONArray evenimenteNoi;
    /** Fiecare poziție: lon, lat, precizie, viteză (m/s, -1 = lipsă), azimut (-1 = lipsă), ora (ms). */
    static final List<double[]> urma = new ArrayList<>();
    /** Cât a stat ecranul stins în tura asta, câte poziții au venit atunci și cea mai lungă pauză din mers. */
    static volatile long stinsMs;
    static volatile int stinsPozitii;
    static volatile long stinsPauza;
    static volatile int alarmeDate;
    /** Când a ajuns ultima oară locul la server; 0 = încă nu. */
    static volatile long trimisLa;
    static volatile boolean trimisOprit;
    private static final String SERVER = "https://harta.ttr.quest/api/loc/scrie";
    private static volatile NavigatieService pornit;
    private Distribuire distribuire;

    private final Handler ceas = new Handler(Looper.getMainLooper());
    private LocationManager gps;
    private PowerManager.WakeLock treaz;
    private TextToSpeech voce;
    private boolean voceGata;
    private Urmarire traseu;
    private Apropiere apropiere = new Apropiere();
    private Indicatii indicatii = new Indicatii(new ArrayList<>());
    private JSONObject optiuni = new JSONObject();
    private double simulare;
    private double mers;
    private boolean eraAfara;
    private boolean anuntatSosirea;
    private long ultimaAlarma;
    private long ultimulSemnal;
    private int alarme;
    private long ultimaNotificare;
    private Paza paza;
    private BufferedWriter fisier;
    private boolean ecran = true;
    private long stinsLa;
    private int stinsAici;
    private long pauzaAici;
    private boolean gpsOprit;
    private long ultimaBaterie;
    private BroadcastReceiver stari;
    private boolean astept;

    static File dosar(Context c) {
        File d = new File(c.getFilesDir(), "navigatie");
        d.mkdirs();
        return d;
    }

    /** Există cât timp o tură e în curs. Dacă rămâne fără serviciu, tura a fost întreruptă de telefon. */
    static File semn(Context c) {
        return new File(dosar(c), "in-curs");
    }

    /** Există cât timp cei de acasă te pot vedea. */
    static File distribuit(Context c) {
        return new File(dosar(c), "distribuie.json");
    }

    /** Pagina a pornit sau a oprit linkul în timpul turei. */
    static void distribuireSchimbata() {
        NavigatieService s = pornit;
        if (s != null) s.ceas.post(s::iaDistribuirea);
    }

    /** Pagina a găsit alt drum. Simularea merge pe traseul ei, deci o ia de la început pe cel nou. */
    static void traseuSchimbat() {
        NavigatieService s = pornit;
        if (s != null) s.ceas.post(s::iaTraseul);
    }

    private void iaTraseul() {
        if (!activ) return;
        try {
            citesteTraseul();
            manager().cancel(ID_ALERTA);
            // Cele de lângă tine se știu deja: nu le anunța din nou.
            double[] u = null;
            synchronized (urma) {
                if (!urma.isEmpty()) u = urma.get(urma.size() - 1);
            }
            if (u != null) {
                traseu.pozitie(u[0], u[1], u[2]);
                apropiere = new Apropiere();
                apropiere.pune(traseu, evenimente(optiuni.optJSONArray("evenimente")), true);
            }
            noteaza("Traseu nou, " + Math.round(traseu.lungime) + " m");
        } catch (IOException | JSONException e) {
            noteaza("Nu pot citi traseul nou: " + e.getMessage());
        }
    }

    private void iaDistribuirea() {
        Distribuire vechi = distribuire;
        distribuire = null;
        if (!activ || simulare > 0 || !distribuit(this).exists()) {
            if (vechi != null) noteaza("Cei de acasă nu te mai văd");
            return;
        }
        try {
            JSONObject o = new JSONObject(citeste(distribuit(this)));
            Distribuire d = new Distribuire(o.getString("secret"), o.getString("scriere"), o.getString("traseu"));
            synchronized (urma) {
                for (double[] p : urma) d.pozitie(p);
            }
            distribuire = d;
            trimisLa = 0;
            trimisOprit = false;
            noteaza("Cei de acasă te pot vedea");
            distribuie();
        } catch (IOException | JSONException e) {
            noteaza("Nu pot porni linkul pentru cei de acasă: " + e.getMessage());
        }
    }

    private void distribuie() {
        Distribuire d = distribuire;
        if (d == null || !d.eTimpul(SystemClock.elapsedRealtime(), paza != null && paza.stai)) return;
        trimite(d, false);
    }

    /** Pe alt fir: cu semnal slab o cerere ține și jumătate de minut, iar alarma nu are voie să aștepte. */
    private void trimite(Distribuire d, boolean gata) {
        String corp;
        try {
            corp = d.cerere(SystemClock.elapsedRealtime(), System.currentTimeMillis(), baterie(this), gata);
        } catch (GeneralSecurityException e) {
            d.oprit = true;
            noteaza("Telefonul nu poate sigila locul: " + e.getMessage());
            return;
        }
        // La final serviciul se închide sub noi, deci cererea își ține singură telefonul treaz.
        PowerManager.WakeLock w = ((PowerManager) getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "ttrharta:acasa");
        w.acquire(45_000);
        new Thread(() -> {
            int cod = 0;
            String r = "";
            try {
                HttpURLConnection c = (HttpURLConnection) new URL(SERVER).openConnection();
                try {
                    byte[] o = corp.getBytes(StandardCharsets.UTF_8);
                    c.setConnectTimeout(15_000);
                    c.setReadTimeout(20_000);
                    c.setRequestMethod("POST");
                    c.setRequestProperty("Content-Type", "application/json");
                    c.setDoOutput(true);
                    c.setFixedLengthStreamingMode(o.length);
                    c.getOutputStream().write(o);
                    cod = c.getResponseCode();
                    if (cod == 200) {
                        byte[] b = new byte[200];
                        int n = 0;
                        try (InputStream i = c.getInputStream()) {
                            for (int k; n < b.length && (k = i.read(b, n, b.length - n)) > 0; ) n += k;
                        }
                        r = new String(b, 0, n, StandardCharsets.UTF_8);
                    }
                } finally {
                    c.disconnect();
                }
            } catch (IOException | RuntimeException e) {
                // Fără semnal: Distribuire încearcă din nou, din ce în ce mai rar.
                cod = 0;
            } finally {
                if (w.isHeld()) w.release();
            }
            int cu = cod;
            String text = r;
            ceas.post(() -> {
                d.raspuns(cu, text);
                if (d != distribuire) return;
                if (cu == 200) trimisLa = System.currentTimeMillis();
                if (d.oprit) {
                    trimisOprit = true;
                    distribuit(this).delete();
                    noteaza("Serverul a oprit linkul (" + cu + ")");
                }
            });
        }, "acasa").start();
    }

    static File jurnal(Context c) {
        return new File(dosar(c), "jurnal.txt");
    }

    private void noteaza(String text) {
        File f = jurnal(this);
        if (f.length() > 200_000) return;
        try (FileWriter w = new FileWriter(f, true)) {
            w.write(new SimpleDateFormat("HH:mm:ss", Locale.ROOT).format(new Date()) + " " + text + "\n");
        } catch (IOException e) {
            // Jurnalul ajută la probă; navigarea merge și fără el.
        }
    }

    /** Economisirea bateriei poate opri sau rări GPS-ul când se stinge ecranul, chiar și pentru un serviciu pornit de tine. */
    static boolean economisireaOpresteGps(Context c) {
        PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
        if (Build.VERSION.SDK_INT < 28 || !pm.isPowerSaveMode()) return false;
        int m = pm.getLocationPowerSaveMode();
        return m == PowerManager.LOCATION_MODE_GPS_DISABLED_WHEN_SCREEN_OFF
            || m == PowerManager.LOCATION_MODE_ALL_DISABLED_WHEN_SCREEN_OFF
            || m == PowerManager.LOCATION_MODE_THROTTLE_REQUESTS_WHEN_SCREEN_OFF;
    }

    static boolean faraRestrictii(Context c) {
        return ((PowerManager) c.getSystemService(Context.POWER_SERVICE)).isIgnoringBatteryOptimizations(c.getPackageName());
    }

    static int volumAlarma(Context c) {
        return ((AudioManager) c.getSystemService(Context.AUDIO_SERVICE)).getStreamVolume(AudioManager.STREAM_ALARM);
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
        if (intent != null && PROBA.equals(intent.getAction())) return proba(intent);
        boolean reluat = intent == null || CONTINUA.equals(intent.getAction());
        if (reluat && activ) return START_STICKY;
        if (intent == null && !semn(this).exists()) {
            stopSelf();
            return START_NOT_STICKY;
        }
        try {
            citesteTraseul();
            canale();
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.ACCESS_FINE_LOCATION) != PackageManager.PERMISSION_GRANTED) throw new SecurityException("fără acces la locație");
            inFata("Caut sateliți");
        } catch (IOException | JSONException | RuntimeException e) {
            if (reluat && semn(this).exists()) intrerupt(e);
            else opreste(String.valueOf(e.getMessage()));
            return START_NOT_STICKY;
        }
        curata();
        manager().cancel(ID_GPS);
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
        long acum = SystemClock.elapsedRealtime();
        try {
            if (!reluat) {
                jurnal(this).delete();
                stinsMs = stinsPauza = 0;
                stinsPozitii = alarmeDate = 0;
            }
            semn(this).createNewFile();
            fisier = new BufferedWriter(new FileWriter(new File(dosar(this), "urma.csv"), true));
        } catch (IOException e) {
            // Discul plin nu trebuie să oprească alarma; urma rămâne în memorie.
        }
        paza = new Paza(optiuni.optLong("interval", 3000), acum);
        pornit = this;
        iaDistribuirea();
        ultimaBaterie = acum;
        gpsOprit = false;
        noteaza((reluat ? "Reluat după ce telefonul a oprit serviciul" : "Pornit") + ", " + Build.MANUFACTURER + " " + Build.MODEL + ", Android " + Build.VERSION.RELEASE
            + ", baterie " + baterie(this) + "%, " + (faraRestrictii(this) ? "fără restricții de baterie" : "cu restricții de baterie")
            + (((PowerManager) getSystemService(Context.POWER_SERVICE)).isPowerSaveMode() ? ", economisire pornită" : ""));
        treaz();
        pornesteVocea();
        asculta();
        if (simulare > 0 && traseu.areTraseu()) {
            ceas.post(pas);
        } else {
            gps = (LocationManager) getSystemService(Context.LOCATION_SERVICE);
            if (!cereGps()) {
                opreste("GPS-ul nu e disponibil");
                return START_NOT_STICKY;
            }
            ceas.postDelayed(straja, 15000);
        }
        return START_STICKY;
    }

    private void inFata(String text) {
        ServiceCompat.startForeground(this, ID_MERS, notificare(text), Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION : 0);
    }

    /** Sună alarma peste zece secunde, ca să apuci să stingi ecranul. */
    private int proba(Intent i) {
        if (activ) return START_STICKY;
        curata();
        try {
            optiuni = new JSONObject().put("nume", "Probă de alarmă");
            for (String k : new String[] { "vibratii", "sunet", "voce" }) optiuni.put(k, i.getBooleanExtra(k, k.equals("vibratii")));
            canale();
            inFata("Stinge ecranul. Alarma sună în 10 secunde.");
        } catch (JSONException | RuntimeException e) {
            opreste(String.valueOf(e.getMessage()));
            return START_NOT_STICKY;
        }
        treaz();
        pornesteVocea();
        ceas.postDelayed(() -> alerta("Așa sună alarma", "O auzi și când ieși de pe traseu.", true), 10000);
        ceas.postDelayed(() -> opreste("notificare"), 18000);
        return START_NOT_STICKY;
    }

    /** Android nu lasă mereu un serviciu cu GPS să repornească singur. O apăsare pe notificare îi dă voie. */
    private void intrerupt(Exception e) {
        noteaza("Telefonul a oprit serviciul și nu îl lasă să repornească: " + e.getMessage());
        Intent i = new Intent(this, NavigatieService.class).setAction(CONTINUA);
        PendingIntent p = Build.VERSION.SDK_INT >= 26 ? PendingIntent.getForegroundService(this, 2, i, PendingIntent.FLAG_IMMUTABLE) : PendingIntent.getService(this, 2, i, PendingIntent.FLAG_IMMUTABLE);
        canale();
        alerta("Navigarea s-a întrerupt", "Apasă aici ca să continui tura.", ID_GPS, true, p);
        stopSelf();
    }

    private void treaz() {
        if (treaz == null) {
            treaz = ((PowerManager) getSystemService(Context.POWER_SERVICE)).newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "ttrharta:navigatie");
            treaz.setReferenceCounted(false);
        }
        // Se prelungește cât merge tura. Dacă serviciul se blochează, telefonul poate dormi după o oră.
        treaz.acquire(O_ORA);
    }

    private static AudioAttributes caAlarma(int continut) {
        return new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(continut).build();
    }

    private void pornesteVocea() {
        if (!optiuni.optBoolean("voce")) return;
        voce = new TextToSpeech(this, (stare) -> {
            if (voce == null) return;
            if (stare != TextToSpeech.SUCCESS) {
                noteaza("Vocea nu pornește");
                return;
            }
            int r = voce.setLanguage(new Locale("ro", "RO"));
            voceGata = r != TextToSpeech.LANG_MISSING_DATA && r != TextToSpeech.LANG_NOT_SUPPORTED;
            if (!voceGata) noteaza("Telefonul nu are voce în română");
            voce.setAudioAttributes(caAlarma(AudioAttributes.CONTENT_TYPE_SPEECH));
            voce.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                @Override public void onStart(String id) {}
                @Override public void onDone(String id) {}
                @Override public void onError(String id) { ceas.post(() -> noteaza("Vocea a dat eroare")); }
            });
        });
    }

    private boolean cereGps() {
        try {
            gps.removeUpdates(this);
            gps.requestLocationUpdates(LocationManager.GPS_PROVIDER, paza.interval(), 0f, this, Looper.getMainLooper());
            return true;
        } catch (SecurityException | IllegalArgumentException e) {
            noteaza("Cererea GPS a eșuat: " + e.getMessage());
            return false;
        }
    }

    /** Fără poziții nu se poate hotărî nicio alarmă, deci cineva trebuie să observe că lipsesc. */
    private final Runnable straja = new Runnable() {
        @Override
        public void run() {
            if (!activ) return;
            ceas.postDelayed(this, 15000);
            treaz();
            distribuie();
            long acum = SystemClock.elapsedRealtime();
            if (acum - ultimaBaterie >= O_ORA / 2) {
                ultimaBaterie = acum;
                noteaza("Baterie " + baterie(NavigatieService.this) + "%");
            }
            if (gpsOprit) return;
            Paza.Semn s = paza.verifica(acum);
            if (s == Paza.Semn.CERE_DIN_NOU) {
                noteaza("Nicio poziție bună de " + paza.tacere(acum) / 1000 + " s, cer GPS-ul din nou");
                cereGps();
            } else if (s == Paza.Semn.PIERDUT) {
                long min = paza.tacere(acum) / 60000;
                manager().notify(ID_MERS, notificare("Fără semnal GPS"));
                alerta(paza.areGps ? "Am pierdut GPS-ul" : "Încă nu am semnal GPS", "De " + min + " min nu știu unde ești, deci nu te pot anunța dacă ieși de pe traseu.", ID_GPS, true, deschide());
            }
        }
    };

    private void asculta() {
        stari = new BroadcastReceiver() {
            @Override
            public void onReceive(Context c, Intent i) {
                PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE);
                if (Intent.ACTION_SCREEN_OFF.equals(i.getAction())) ecranStins();
                else if (Intent.ACTION_SCREEN_ON.equals(i.getAction())) ecranAprins();
                else if (PowerManager.ACTION_DEVICE_IDLE_MODE_CHANGED.equals(i.getAction())) noteaza(pm.isDeviceIdleMode() ? "Telefonul a intrat în somn adânc" : "Telefonul a ieșit din somnul adânc");
                else if (PowerManager.ACTION_POWER_SAVE_MODE_CHANGED.equals(i.getAction())) {
                    noteaza(pm.isPowerSaveMode() ? "Economisire pornită" : "Economisire oprită");
                    avertizeazaEconomisirea();
                }
            }
        };
        IntentFilter f = new IntentFilter(Intent.ACTION_SCREEN_OFF);
        f.addAction(Intent.ACTION_SCREEN_ON);
        f.addAction(PowerManager.ACTION_DEVICE_IDLE_MODE_CHANGED);
        f.addAction(PowerManager.ACTION_POWER_SAVE_MODE_CHANGED);
        ContextCompat.registerReceiver(this, stari, f, ContextCompat.RECEIVER_NOT_EXPORTED);
        ecran = true;
        if (!((PowerManager) getSystemService(Context.POWER_SERVICE)).isInteractive()) ecranStins();
        avertizeazaEconomisirea();
    }

    private void avertizeazaEconomisirea() {
        if (simulare <= 0 && economisireaOpresteGps(this)) alerta("Economisirea bateriei oprește GPS-ul", "Cu ea pornită nu te pot urmări cu ecranul stins. Oprește-o cât ești în tură.", ID_GPS, true, deschide());
    }

    private void ecranStins() {
        if (!ecran) return;
        ecran = false;
        stinsLa = SystemClock.elapsedRealtime();
        stinsAici = 0;
        pauzaAici = 0;
        noteaza("Ecran stins");
    }

    private void ecranAprins() {
        if (ecran) return;
        ecran = true;
        ultimaNotificare = 0;
        inchideStins("Ecran aprins");
    }

    private void inchideStins(String ce) {
        long cat = SystemClock.elapsedRealtime() - stinsLa;
        stinsMs += cat;
        noteaza(ce + " după " + cat / 1000 + " s: " + stinsAici + " poziții, cea mai lungă pauză din mers " + pauzaAici / 1000 + " s, baterie " + baterie(this) + "%");
    }

    /** Senzorul de mișcare merge aproape gratis și trezește GPS-ul când pleci iar. */
    private final TriggerEventListener miscare = new TriggerEventListener() {
        @Override
        public void onTrigger(TriggerEvent e) {
            astept = false;
            if (!activ || paza == null || !paza.stai) return;
            paza.miscare(SystemClock.elapsedRealtime());
            noteaza("Te-ai mișcat, GPS des");
            cereGps();
        }
    };

    private void senzor(boolean porneste) {
        SensorManager m = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
        Sensor s = m == null ? null : m.getDefaultSensor(Sensor.TYPE_SIGNIFICANT_MOTION);
        if (s == null || porneste == astept) return;
        if (porneste) astept = m.requestTriggerSensor(miscare, s);
        else {
            m.cancelTriggerSensor(miscare, s);
            astept = false;
        }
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
        indicatii = new Indicatii(indicatii(optiuni.optJSONArray("indicatii")));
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

    private static List<Indicatii.Indicatie> indicatii(JSONArray a) {
        List<Indicatii.Indicatie> l = new ArrayList<>();
        for (int i = 0; a != null && i < a.length(); i++) {
            JSONObject o = a.optJSONObject(i);
            if (o != null && !o.optString("text").isEmpty()) l.add(new Indicatii.Indicatie(o.optDouble("la"), o.optInt("parte"), o.optString("text")));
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
    @Override public void onProviderEnabled(String provider) {
        if (!gpsOprit) return;
        gpsOprit = false;
        noteaza("Locația e pornită");
        manager().cancel(ID_GPS);
    }
    @Override public void onStatusChanged(String provider, int status, Bundle extras) {}
    @Override public void onProviderDisabled(String provider) {
        if (gpsOprit) return;
        gpsOprit = true;
        alerta("GPS-ul e oprit", "Pornește locația ca să continui navigarea.", ID_GPS, true, deschide());
    }

    private void primeste(double[] p) {
        synchronized (urma) {
            urma.add(p);
        }
        try {
            if (fisier != null) {
                fisier.write(String.format(Locale.ROOT, "%.6f,%.6f,%.1f,%.2f,%.1f,%.0f\n", p[0], p[1], p[2], p[3], p[4], p[5]));
                fisier.flush();
            }
        } catch (IOException e) {
            // Discul plin nu trebuie să oprească alarma; urma rămâne în memorie.
        }
        vegheaza(p);
        if (distribuire != null) {
            distribuire.pozitie(p);
            distribuie();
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
            // Pe rând: două voci deodată nu se înțeleg. Intersecția așteaptă poziția următoare.
            if (a == null) laIntersectie();
            else alerta(a.metri < 20 ? a.e.nume + " aici" : a.e.nume + " la " + a.metri + " m", a.e.nota.isEmpty() ? "Raportat pe traseu." : a.e.nota, ID_EVENIMENT, true, deschide());
        }
        // Cu ecranul stins nu are cine citi: nici notificarea, nici pagina, care își ia pozițiile când revine.
        if (!ecran) return;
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

    /** O indicație veche pe ecranul blocat trimite greșit. */
    private final Runnable uitaIntersectia = () -> manager().cancel(ID_INTERSECTIE);

    private void laIntersectie() {
        if (SystemClock.elapsedRealtime() - ultimulSemnal < 5000) return;
        Indicatii.Anunt a = indicatii.verifica(traseu);
        if (a == null) return;
        noteaza("Intersecție: " + a.text() + (ecran ? "" : " (ecran stins)"));
        if (!ecran || !paginaSeVede) notifica(a.text(), optiuni.optString("nume", ""), ID_INTERSECTIE, deschide());
        ceas.removeCallbacks(uitaIntersectia);
        ceas.postDelayed(uitaIntersectia, 120_000);
        semnal(a.i.parte < 0 ? new long[] { 0, 150, 200, 150 } : a.i.parte > 0 ? new long[] { 0, 150, 200, 150, 200, 150 } : new long[] { 0, 150 }, false, a.spus());
    }

    private void vegheaza(double[] p) {
        long acum = SystemClock.elapsedRealtime();
        boolean prima = !paza.areGps;
        boolean statea = paza.stai;
        long asteptat = paza.interval();
        boolean revenit = paza.pozitie(acum, p[0], p[1], p[2]);
        if (prima && paza.areGps) noteaza("Prima poziție, ±" + Math.round(p[2]) + " m");
        if (p[2] <= Paza.PRECIZIE) {
            if (!ecran) {
                stinsAici++;
                stinsPozitii++;
                if (!statea) {
                    pauzaAici = Math.max(pauzaAici, paza.pauza);
                    stinsPauza = Math.max(stinsPauza, paza.pauza);
                }
            }
            if (paza.pauza > Math.max(30000, 3 * asteptat)) noteaza("Fără poziție bună timp de " + paza.pauza / 1000 + " s");
        }
        if (revenit) {
            manager().cancel(ID_GPS);
            alerta("GPS-ul a revenit", null, false);
        }
        if (gps == null || paza.stai == statea) return;
        noteaza(paza.stai ? "Stai pe loc, GPS rar" : "Mergi, GPS des");
        senzor(paza.stai);
        cereGps();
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
        alerta(titlu, text, ID_ALERTA, tare, deschide());
    }

    private void alerta(String titlu, String text, int id, boolean tare, PendingIntent laApasare) {
        alarmeDate++;
        noteaza("Alertă: " + titlu + (text == null ? "" : ". " + text) + (ecran ? "" : " (ecran stins)") + (optiuni.optBoolean("sunet", true) && volumAlarma(this) == 0 ? " (volumul alarmei e zero)" : ""));
        if (text != null) notifica(titlu, text, id, laApasare);
        ultimulSemnal = SystemClock.elapsedRealtime();
        semnal(tare ? new long[] { 0, 500, 200, 500, 200, 500 } : new long[] { 0, 200 }, tare, text == null ? titlu : titlu + ". " + text);
    }

    private void notifica(String titlu, String text, int id, PendingIntent laApasare) {
        manager().notify(id, new NotificationCompat.Builder(this, CANAL_ALERTE)
            .setSmallIcon(android.R.drawable.ic_dialog_map).setContentTitle(titlu).setContentText(text)
            .setPriority(NotificationCompat.PRIORITY_HIGH).setCategory(NotificationCompat.CATEGORY_ALARM).setStyle(new NotificationCompat.BigTextStyle().bigText(text))
            .setVisibility(NotificationCompat.VISIBILITY_PUBLIC).setAutoCancel(true).setContentIntent(laApasare).build());
    }

    /** Vibrația, sunetul și vocea, după setări. */
    private void semnal(long[] ritm, boolean tare, String spus) {
        if (optiuni.optBoolean("vibratii", true)) {
            Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            // Ca alarmă: altfel telefonul ignoră vibrația din fundal când economisește bateria sau e pe silențios.
            if (v == null) noteaza("Telefonul nu vibrează");
            else if (Build.VERSION.SDK_INT >= 33) v.vibrate(VibrationEffect.createWaveform(ritm, -1), VibrationAttributes.createForUsage(VibrationAttributes.USAGE_ALARM));
            else if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(ritm, -1), caAlarma(AudioAttributes.CONTENT_TYPE_SONIFICATION));
            else v.vibrate(ritm, -1, caAlarma(AudioAttributes.CONTENT_TYPE_SONIFICATION));
        }
        if (optiuni.optBoolean("sunet", true)) {
            try {
                ToneGenerator t = new ToneGenerator(AudioManager.STREAM_ALARM, 90);
                t.startTone(tare ? ToneGenerator.TONE_CDMA_ALERT_CALL_GUARD : ToneGenerator.TONE_PROP_ACK, tare ? 1200 : 300);
                ceas.postDelayed(t::release, 1500);
            } catch (RuntimeException e) {
                // Unele telefoane refuză tonul când altă aplicație ține sunetul. Vibrația rămâne.
                noteaza("Sunetul a dat eroare: " + e.getMessage());
            }
        }
        if (voceGata && voce != null) {
            ceas.postDelayed(() -> { if (voce != null) voce.speak(spus, TextToSpeech.QUEUE_FLUSH, null, "alerta"); }, 1300);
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
        manager().cancel(ID_INTERSECTIE);
        if (gps != null) gps.removeUpdates(this);
        gps = null;
        senzor(false);
        if (stari != null) unregisterReceiver(stari);
        stari = null;
        try {
            if (fisier != null) fisier.close();
        } catch (IOException e) {
            // Fiecare poziție a fost deja scrisă.
        }
        fisier = null;
        if (treaz != null && treaz.isHeld()) treaz.release();
        treaz = null;
        if (voce != null) voce.shutdown();
        voce = null;
        voceGata = false;
    }

    private void opreste(String motiv) {
        boolean era = activ;
        if (era) incheie(motiv);
        activ = false;
        semn(this).delete();
        curata();
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE);
        stopSelf();
        Ascultator a = ascultator;
        if (a != null && (era || !"notificare".equals(motiv))) a.oprit(motiv);
    }

    private void incheie(String motiv) {
        // Dacă telefonul a oprit serviciul, tura merge mai departe când revine; altfel, cei de acasă află că s-a terminat.
        if (!"de telefon".equals(motiv)) {
            if (distribuire != null && distribuire.areCeTrimite()) trimite(distribuire, true);
            distribuit(this).delete();
        }
        distribuire = null;
        pornit = null;
        if (!ecran) inchideStins("Oprit cu ecranul stins,");
        ecran = true;
        noteaza("Oprit (" + motiv + "), baterie " + baterie(this) + "%");
    }

    @Override
    public void onDestroy() {
        if (activ) incheie(semn(this).exists() ? "de telefon" : "din aplicație");
        activ = false;
        curata();
        super.onDestroy();
    }

    static String citeste(File f) throws IOException {
        return citeste(f, "");
    }

    static String citeste(File f, String intreRanduri) throws IOException {
        StringBuilder s = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new FileReader(f))) {
            for (String l; (l = r.readLine()) != null; ) s.append(l).append(intreRanduri);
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
