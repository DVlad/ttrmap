package com.ttr.map.proba;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.net.Uri;
import androidx.activity.result.ActivityResult;
import androidx.core.content.IntentCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

/** Salvează un GPX unde alege omul, primește GPX-urile deschise din alte aplicații și ieșirile de grup deschise din pagina lor. Partea din pagină e în src/fisiere.ts. */
@CapacitorPlugin(name = "Fisiere")
public class FisierePlugin extends Plugin {

    private static final int MAXIM = 20_000_000;
    private static final String LUAT = "com.ttr.map.proba.luat";

    private Uri primit;
    /** ttrharta://iesire/SECRET/OM/COD, din iesire.html, sau ttrharta://cont/BILET/STARE, din TTR. Pagina îl verifică. */
    private String link;

    @Override
    public void load() {
        ia(getActivity().getIntent());
    }

    @Override
    protected void handleOnNewIntent(Intent i) {
        super.handleOnNewIntent(i);
        if (ia(i)) notifyListeners("primit", new JSObject());
    }

    private boolean ia(Intent i) {
        // Android dă același Intent și când reface ecranul: fără semn, traseul s-ar deschide din nou.
        if (i == null || i.getBooleanExtra(LUAT, false)) return false;
        Uri u = Intent.ACTION_VIEW.equals(i.getAction()) ? i.getData()
            : Intent.ACTION_SEND.equals(i.getAction()) ? IntentCompat.getParcelableExtra(i, Intent.EXTRA_STREAM, Uri.class) : null;
        if (u != null && "ttrharta".equals(u.getScheme())) {
            i.putExtra(LUAT, true);
            link = u.toString();
            return true;
        }
        // Doar ce dă altă aplicație: o cale file:// ar putea arăta spre fișierele noastre.
        if (u == null || !"content".equals(u.getScheme()) || (getContext().getPackageName() + ".fileprovider").equals(u.getAuthority())) return false;
        i.putExtra(LUAT, true);
        primit = u;
        return true;
    }

    @PluginMethod
    public void primit(PluginCall call) {
        Uri u = primit;
        primit = null;
        JSObject o = new JSObject();
        if (link != null) {
            // Dacă aștepta și un fișier, rămâne pentru data viitoare.
            primit = u;
            call.resolve(o.put("link", link));
            link = null;
            return;
        }
        if (u == null) {
            call.resolve(o);
            return;
        }
        getBridge().execute(() -> {
            try (InputStream f = getContext().getContentResolver().openInputStream(u)) {
                if (f == null) throw new IOException("fișierul lipsește");
                ByteArrayOutputStream b = new ByteArrayOutputStream();
                byte[] t = new byte[65536];
                for (int n; (n = f.read(t)) > 0; ) {
                    b.write(t, 0, n);
                    if (b.size() > MAXIM) throw new IOException("Fișierul e prea mare.");
                }
                o.put("text", new String(b.toByteArray(), StandardCharsets.UTF_8));
            } catch (IOException | RuntimeException e) {
                o.put("eroare", String.valueOf(e.getMessage()));
            }
            call.resolve(o);
        });
    }

    @PluginMethod
    public void salveaza(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            // Cu tipul GPX, unele telefoane adaugă încă o extensie după nume.
            .setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE, call.getString("nume", "traseu.gpx"));
        try {
            startActivityForResult(call, i, "ales");
        } catch (ActivityNotFoundException e) {
            call.reject("Telefonul nu are un loc unde să salveze. Încearcă Trimite.");
        }
    }

    @ActivityCallback
    private void ales(PluginCall call, ActivityResult r) {
        if (call == null) return;
        Uri u = r.getResultCode() == Activity.RESULT_OK && r.getData() != null ? r.getData().getData() : null;
        if (u == null) {
            call.resolve(new JSObject().put("salvat", false));
            return;
        }
        getBridge().execute(() -> {
            try (OutputStream f = getContext().getContentResolver().openOutputStream(u, "wt")) {
                if (f == null) throw new IOException("fișierul nu se deschide");
                f.write(call.getString("text", "").getBytes(StandardCharsets.UTF_8));
            } catch (IOException | RuntimeException e) {
                call.reject("Nu pot salva: " + e.getMessage());
                return;
            }
            call.resolve(new JSObject().put("salvat", true));
        });
    }
}
