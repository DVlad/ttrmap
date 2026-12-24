package com.ttr.map.proba;

import android.Manifest;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.location.LocationManager;
import android.net.Uri;
import android.os.Build;
import android.provider.Settings;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.location.LocationManagerCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;
import java.io.File;
import java.io.IOException;
import org.json.JSONException;

/** Legătura dintre pagină și NavigatieService. Partea din pagină e în src/navigatie.ts. */
@CapacitorPlugin(
    name = "Navigatie",
    permissions = {
        @Permission(alias = "locatie", strings = { Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION }),
        @Permission(alias = "notificari", strings = { "android.permission.POST_NOTIFICATIONS" }),
    }
)
public class NavigatiePlugin extends Plugin {

    private NavigatieService.Ascultator alMeu;

    @Override
    public void load() {
        alMeu = new NavigatieService.Ascultator() {
            @Override
            public void pozitie(double[] p) {
                JSObject o = new JSObject();
                o.put("p", vector(p));
                notifyListeners("pozitie", o);
            }

            @Override
            public void oprit(String motiv) {
                JSObject o = new JSObject();
                o.put("motiv", motiv);
                notifyListeners("oprit", o);
            }
        };
        NavigatieService.ascultator = alMeu;
    }

    @Override
    protected void handleOnDestroy() {
        // O pagină nouă poate porni înainte ca asta să se închidă.
        if (NavigatieService.ascultator == alMeu) NavigatieService.ascultator = null;
    }

    @Override
    protected void handleOnPause() {
        NavigatieService.paginaSeVede = false;
    }

    /** Întrebarea despre baterie apare peste aplicație și pagina nu află singură că ai răspuns. */
    @Override
    protected void handleOnResume() {
        NavigatieService.paginaSeVede = true;
        notifyListeners("revenit", new JSObject());
    }

    private static JSArray vector(double[] p) {
        JSArray a = new JSArray();
        try {
            for (double v : p) a.put(v);
        } catch (JSONException e) {
            throw new IllegalStateException(e);
        }
        return a;
    }

    @PluginMethod
    public void porneste(PluginCall call) {
        if (getPermissionState("locatie") != PermissionState.GRANTED) requestPermissionForAlias("locatie", call, "dupaLocatie");
        else dupaLocatie(call);
    }

    @PermissionCallback
    private void dupaLocatie(PluginCall call) {
        if (ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_FINE_LOCATION) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            call.reject("Am nevoie de locația exactă. O poți permite din setările telefonului.");
            return;
        }
        // Fără notificări navigarea merge, dar alarma nu se vede pe ecranul blocat.
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notificari") != PermissionState.GRANTED && getPermissionState("notificari") != PermissionState.DENIED) {
            requestPermissionForAlias("notificari", call, "dupaNotificari");
        } else {
            dupaNotificari(call);
        }
    }

    @PermissionCallback
    private void dupaNotificari(PluginCall call) {
        try {
            File d = NavigatieService.dosar(getContext());
            NavigatieService.scrie(new File(d, "traseu.json"), call.getData().toString());
            NavigatieService.scrie(new File(d, "urma.csv"), "");
            NavigatieService.distribuit(getContext()).delete();
            ContextCompat.startForegroundService(getContext(), new Intent(getContext(), NavigatieService.class));
            call.resolve();
        } catch (IOException | RuntimeException e) {
            call.reject("Nu pot porni navigarea: " + e.getMessage());
        }
    }

    /** Lista de evenimente, după ce ai raportat sau ai votat în timpul turei ori au venit rapoarte de la alții. */
    @PluginMethod
    public void evenimente(PluginCall call) {
        JSArray l = call.getArray("lista", new JSArray());
        try {
            // Și pe disc: dacă Android repornește serviciul, pornește cu lista nouă.
            File f = new File(NavigatieService.dosar(getContext()), "traseu.json");
            if (f.exists()) {
                org.json.JSONObject o = new org.json.JSONObject(NavigatieService.citeste(f));
                o.put("evenimente", l);
                NavigatieService.scrie(f, o.toString());
            }
        } catch (IOException | JSONException e) {
            // Serviciul primește lista din memorie; copia de pe disc contează doar la repornire.
        }
        // După fișier: dacă serviciul tocmai pornește și l-a citit pe cel vechi, o ia de aici.
        NavigatieService.evenimenteNoi = l;
        call.resolve();
    }

    /** Alt drum în aceeași tură, după ce te-ai abătut. Urma de până acum rămâne. */
    @PluginMethod
    public void traseuNou(PluginCall call) {
        try {
            File f = new File(NavigatieService.dosar(getContext()), "traseu.json");
            org.json.JSONObject o = new org.json.JSONObject(NavigatieService.citeste(f));
            for (String k : new String[] { "nume", "puncte", "evenimente", "indicatii" }) o.put(k, call.getData().get(k));
            NavigatieService.scrie(f, o.toString());
            NavigatieService.traseuSchimbat();
            call.resolve();
        } catch (IOException | JSONException e) {
            call.reject("Nu pot schimba traseul: " + e.getMessage());
        }
    }

    /** Trimite locul, sigilat, cât merge tura. Linkul și sigilarea traseului se fac în pagină. */
    @PluginMethod
    public void distribuie(PluginCall call) {
        try {
            NavigatieService.scrie(NavigatieService.distribuit(getContext()), call.getData().toString());
            NavigatieService.trimisLa = 0;
            NavigatieService.trimisOprit = false;
            NavigatieService.distribuireSchimbata();
            call.resolve();
        } catch (IOException e) {
            call.reject("Nu pot porni linkul: " + e.getMessage());
        }
    }

    @PluginMethod
    public void nuMaiDistribui(PluginCall call) {
        NavigatieService.distribuit(getContext()).delete();
        NavigatieService.distribuireSchimbata();
        call.resolve();
    }

    /** Reia tura pe care a întrerupt-o telefonul. Urma de până acum rămâne. */
    @PluginMethod
    public void continua(PluginCall call) {
        if (!areLocatie()) {
            call.reject("Am nevoie de locația exactă.");
            return;
        }
        serviciu(call, new Intent(getContext(), NavigatieService.class).setAction(NavigatieService.CONTINUA));
    }

    @PluginMethod
    public void probeaza(PluginCall call) {
        if (!areLocatie()) {
            call.reject("Alarma pornește odată cu GPS-ul. Permite întâi locația.");
            return;
        }
        Intent i = new Intent(getContext(), NavigatieService.class).setAction(NavigatieService.PROBA);
        for (String k : new String[] { "vibratii", "sunet", "voce" }) i.putExtra(k, call.getBoolean(k, false));
        serviciu(call, i);
    }

    private void serviciu(PluginCall call, Intent i) {
        try {
            ContextCompat.startForegroundService(getContext(), i);
            call.resolve();
        } catch (RuntimeException e) {
            call.reject("Nu pot porni: " + e.getMessage());
        }
    }

    private boolean areLocatie() {
        return ContextCompat.checkSelfPermission(getContext(), Manifest.permission.ACCESS_FINE_LOCATION) == android.content.pm.PackageManager.PERMISSION_GRANTED;
    }

    /** Ce poate opri GPS-ul sau alarma cu ecranul stins. */
    @PluginMethod
    public void verifica(PluginCall call) {
        Context c = getContext();
        LocationManager l = (LocationManager) c.getSystemService(Context.LOCATION_SERVICE);
        boolean alerte = true;
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel canal = ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).getNotificationChannel(NavigatieService.CANAL_ALERTE);
            alerte = canal == null || canal.getImportance() != NotificationManager.IMPORTANCE_NONE;
        }
        JSObject o = new JSObject();
        o.put("locatie", l != null && LocationManagerCompat.isLocationEnabled(l));
        o.put("notificari", NotificationManagerCompat.from(c).areNotificationsEnabled() && alerte);
        o.put("baterie", NavigatieService.faraRestrictii(c));
        o.put("economisire", !NavigatieService.economisireaOpresteGps(c));
        o.put("volum", NavigatieService.volumAlarma(c) > 0);
        call.resolve(o);
    }

    /** Deschide setarea telefonului pentru ce a găsit `verifica`. */
    @PluginMethod
    public void repara(PluginCall call) {
        String pachet = getContext().getPackageName();
        Uri u = Uri.parse("package:" + pachet);
        Intent i;
        switch (call.getString("ce", "")) {
            case "locatie": i = new Intent(Settings.ACTION_LOCATION_SOURCE_SETTINGS); break;
            // Google Play cere un motiv pentru întrebarea asta; navigarea cu ecranul stins e unul.
            case "baterie": i = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, u); break;
            case "economisire": i = new Intent(Settings.ACTION_BATTERY_SAVER_SETTINGS); break;
            case "volum": i = new Intent(Settings.ACTION_SOUND_SETTINGS); break;
            case "notificari":
                i = Build.VERSION.SDK_INT >= 26 ? new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE, pachet) : new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, u);
                break;
            default: i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, u);
        }
        try {
            getActivity().startActivity(i);
        } catch (ActivityNotFoundException e) {
            getActivity().startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, u));
        }
        call.resolve();
    }

    @PluginMethod
    public void jurnal(PluginCall call) {
        JSObject o = new JSObject();
        try {
            o.put("text", NavigatieService.citeste(NavigatieService.jurnal(getContext()), "\n"));
        } catch (IOException e) {
            o.put("text", "");
        }
        o.put("stins", NavigatieService.stinsMs);
        o.put("stinsPozitii", NavigatieService.stinsPozitii);
        o.put("stinsPauza", NavigatieService.stinsPauza);
        o.put("alerte", NavigatieService.alarmeDate);
        call.resolve(o);
    }

    @PluginMethod
    public void opreste(PluginCall call) {
        NavigatieService.semn(getContext()).delete();
        getContext().stopService(new Intent(getContext(), NavigatieService.class));
        call.resolve();
    }

    /** Pozițiile de la indicele `de` încolo: pagina le cere la revenire, după ce ecranul a fost stins. */
    @PluginMethod
    public void stare(PluginCall call) {
        int de = call.getInt("de", 0);
        JSArray l = new JSArray();
        int total;
        synchronized (NavigatieService.urma) {
            total = NavigatieService.urma.size();
            for (int i = Math.max(0, de); i < total; i++) l.put(vector(NavigatieService.urma.get(i)));
        }
        JSObject o = new JSObject();
        o.put("activ", NavigatieService.activ);
        o.put("intrerupt", !NavigatieService.activ && NavigatieService.semn(getContext()).exists());
        o.put("total", total);
        o.put("pozitii", l);
        o.put("trimisLa", NavigatieService.trimisLa);
        o.put("trimisOprit", NavigatieService.trimisOprit);
        o.put("baterieInceput", NavigatieService.baterieInceput);
        o.put("baterie", NavigatieService.baterie(getContext()));
        call.resolve(o);
    }
}
