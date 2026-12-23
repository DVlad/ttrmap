package com.ttr.map.proba;

import android.Manifest;
import android.content.Intent;
import android.os.Build;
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

    @Override
    public void load() {
        NavigatieService.ascultator = new NavigatieService.Ascultator() {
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
    }

    @Override
    protected void handleOnDestroy() {
        NavigatieService.ascultator = null;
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

    @PluginMethod
    public void opreste(PluginCall call) {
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
        o.put("total", total);
        o.put("pozitii", l);
        o.put("baterieInceput", NavigatieService.baterieInceput);
        o.put("baterie", NavigatieService.baterie(getContext()));
        call.resolve(o);
    }
}
