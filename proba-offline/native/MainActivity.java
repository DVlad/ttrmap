package com.ttr.map.proba;

import android.net.Uri;
import android.os.Bundle;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.BridgeWebViewClient;
import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.util.Map;

/**
 * Citirea directă a pachetelor de hartă: /_pachet/nume?de=OCTET&amp;cat=OCTEȚI.
 *
 * Intervalul stă în adresă, nu în antetul Range: serverul local Capacitor ignoră sfârșitul intervalului,
 * iar WebView-ul mai sare o dată peste început când vede antetul.
 */
public class MainActivity extends BridgeActivity {

    private static final int MAXIM = 16 * 1024 * 1024;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(NavigatiePlugin.class);
        registerPlugin(DescarcarePlugin.class);
        registerPlugin(FisierePlugin.class);
        super.onCreate(savedInstanceState);
        final File dosar = new File(getFilesDir(), "pachete");
        getBridge().setWebViewClient(
            new BridgeWebViewClient(getBridge()) {
                @Override
                public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                    Uri u = request.getUrl();
                    String cale = u.getPath();
                    if ("localhost".equals(u.getHost()) && cale != null && cale.startsWith("/_pachet/")) {
                        return bucata(dosar, u);
                    }
                    return super.shouldInterceptRequest(view, request);
                }
            }
        );
    }

    private static WebResourceResponse bucata(File dosar, Uri u) {
        try {
            String nume = u.getLastPathSegment();
            long de = Long.parseLong(u.getQueryParameter("de"));
            int cat = Integer.parseInt(u.getQueryParameter("cat"));
            if (nume == null || !nume.matches("[a-z0-9-]+\\.pmtiles") || de < 0 || cat <= 0 || cat > MAXIM) {
                return raspuns(400, "Bad Request", new byte[0]);
            }
            try (RandomAccessFile f = new RandomAccessFile(new File(dosar, nume), "r")) {
                byte[] b = new byte[(int) Math.max(0, Math.min(cat, f.length() - de))];
                f.seek(de);
                f.readFully(b);
                return raspuns(200, "OK", b);
            }
        } catch (IOException | NumberFormatException e) {
            return raspuns(404, "Not Found", new byte[0]);
        }
    }

    private static WebResourceResponse raspuns(int cod, String motiv, byte[] b) {
        return new WebResourceResponse(
            "application/octet-stream", null, cod, motiv, Map.of("Cache-Control", "no-store"), new ByteArrayInputStream(b)
        );
    }
}
