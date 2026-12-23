package com.ttr.map.proba;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.IOException;
import java.net.ConnectException;
import java.net.NoRouteToHostException;
import java.net.SocketTimeoutException;
import java.net.UnknownHostException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/** Legătura dintre pagină și Descarcare. Pagina nu poate lua singură de pe http, iar așa fișierul nu trece prin memoria ei. */
@CapacitorPlugin(name = "Descarcare")
public class DescarcarePlugin extends Plugin {

    private final ExecutorService fir = Executors.newSingleThreadExecutor();
    private final AtomicBoolean stop = new AtomicBoolean();

    @Override
    protected void handleOnDestroy() {
        stop.set(true);
        fir.shutdown();
    }

    @PluginMethod
    public void text(PluginCall call) {
        String adresa = call.getString("adresa", "");
        fir.execute(() -> {
            try {
                JSObject o = new JSObject();
                o.put("text", Descarcare.text(adresa));
                call.resolve(o);
            } catch (IOException | RuntimeException e) {
                call.reject(motiv(e));
            }
        });
    }

    @PluginMethod
    public void fisier(PluginCall call) {
        String adresa = call.getString("adresa", ""), nume = call.getString("nume", ""), sha256 = call.getString("sha256", "");
        long octeti = call.getData().optLong("octeti", -1);
        if (!nume.matches("[a-z0-9-]+\\.(pmtiles|bin|json)") || octeti <= 0) {
            call.reject("Fișier de hartă necunoscut.");
            return;
        }
        stop.set(false);
        fir.execute(() -> {
            try {
                File dosar = new File(getContext().getFilesDir(), "pachete");
                if (!dosar.isDirectory() && !dosar.mkdirs()) throw new IOException("Nu pot face dosarul hărților.");
                File tinta = new File(dosar, nume);
                long deja = new File(dosar, nume + ".part").length();
                if (dosar.getUsableSpace() < octeti - deja + 20_000_000L) throw new IOException("Nu mai e loc pe telefon pentru harta asta.");
                long[] ultim = { 0 };
                Descarcare.fisier(adresa, tinta, octeti, sha256, (n) -> {
                    long acum = System.currentTimeMillis();
                    if (acum - ultim[0] < 150) return;
                    ultim[0] = acum;
                    JSObject o = new JSObject();
                    o.put("nume", nume);
                    o.put("octeti", n);
                    notifyListeners("progres", o);
                }, stop);
                call.resolve();
            } catch (IOException | RuntimeException e) {
                call.reject(motiv(e));
            }
        });
    }

    @PluginMethod
    public void opreste(PluginCall call) {
        stop.set(true);
        call.resolve();
    }

    private static String motiv(Exception e) {
        if (e instanceof ConnectException || e instanceof NoRouteToHostException || e instanceof SocketTimeoutException) {
            return "Nu ajung la serverul de hărți. E pornit și telefonul e pe același Wi-Fi?";
        }
        if (e instanceof UnknownHostException) return "Nu găsesc adresa serverului de hărți.";
        return e.getMessage() != null ? e.getMessage() : e.toString();
    }
}
