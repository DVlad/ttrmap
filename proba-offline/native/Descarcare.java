package com.ttr.map.proba;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.InetAddress;
import java.net.SocketTimeoutException;
import java.net.URL;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Descarcă un fișier de hartă direct pe disc: `.part`, reluare de unde a rămas, verificarea amprentei, apoi redenumire.
 * Fără clase Android, ca să se poată proba pe calculator.
 */
final class Descarcare {

    interface Progres {
        void gata(long octeti);
    }

    static final class Oprita extends IOException {
        Oprita() {
            super("Descărcarea a fost oprită.");
        }
    }

    private static final int MAXIM_TEXT = 1024 * 1024;

    private Descarcare() {}

    static HttpURLConnection deschide(String adresa, long de) throws IOException {
        URL u = new URL(adresa);
        boolean sigur = "https".equals(u.getProtocol());
        if (!sigur) {
            // Fără criptare mergem doar în rețeaua de acasă, niciodată pe internet.
            InetAddress a = InetAddress.getByName(u.getHost());
            if (!"http".equals(u.getProtocol()) || !(a.isSiteLocalAddress() || a.isLoopbackAddress() || a.isLinkLocalAddress())) {
                throw new IOException("Adresa trebuie să fie din rețeaua ta de acasă sau să înceapă cu https.");
            }
        }
        HttpURLConnection c = (HttpURLConnection) u.openConnection();
        c.setConnectTimeout(8000);
        c.setReadTimeout(20000);
        c.setInstanceFollowRedirects(sigur);
        c.setRequestProperty("Accept-Encoding", "identity");
        if (de > 0) c.setRequestProperty("Range", "bytes=" + de + "-");
        return c;
    }

    static String text(String adresa) throws IOException {
        HttpURLConnection c = deschide(adresa, 0);
        try {
            if (c.getResponseCode() != 200) throw new IOException("Serverul de hărți a răspuns cu " + c.getResponseCode() + ".");
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            try (InputStream i = c.getInputStream()) {
                byte[] b = new byte[8192];
                for (int n; (n = i.read(b)) > 0; ) {
                    o.write(b, 0, n);
                    if (o.size() > MAXIM_TEXT) throw new IOException("Răspunsul serverului e prea mare.");
                }
            }
            return o.toString("UTF-8");
        } finally {
            c.disconnect();
        }
    }

    static void fisier(String adresa, File tinta, long octeti, String sha256, Progres p, AtomicBoolean stop) throws IOException {
        File part = new File(tinta.getPath() + ".part");
        boolean reluat = part.length() > 0;
        try {
            ia(adresa, part, octeti, p, stop);
            if (!sha256.equals(amprenta(part))) {
                stergeStricat(part);
                // Bucata rămasă putea fi din altă versiune a hărții: o luăm o dată de la capăt.
                if (!reluat) throw new IOException("Fișierul " + tinta.getName() + " a venit stricat. Mai încearcă o dată.");
                ia(adresa, part, octeti, p, stop);
                if (!sha256.equals(amprenta(part))) {
                    stergeStricat(part);
                    throw new IOException("Fișierul " + tinta.getName() + " a venit stricat. Mai încearcă o dată.");
                }
            }
        } catch (SocketTimeoutException e) {
            throw new IOException("Serverul de hărți nu răspunde.", e);
        }
        // Pe Android, renameTo înlocuiește fișierul vechi dintr-o mișcare.
        if (!part.renameTo(tinta)) throw new IOException("Nu pot salva " + tinta.getName() + ".");
    }

    private static void stergeStricat(File part) throws IOException {
        if (!part.delete()) throw new IOException("Nu pot șterge o descărcare stricată.");
    }

    private static void ia(String adresa, File part, long octeti, Progres p, AtomicBoolean stop) throws IOException {
        long de = part.length();
        if (de > octeti) {
            stergeStricat(part);
            de = 0;
        }
        if (de == octeti) return;
        HttpURLConnection c = deschide(adresa, de);
        try {
            int cod = c.getResponseCode();
            if (cod != 200 && cod != 206) throw new IOException("Serverul de hărți a răspuns cu " + cod + ".");
            // Un server care nu știe de reluare trimite tot fișierul: scriem de la capăt.
            boolean continua = cod == 206 && de > 0;
            if (!continua) de = 0;
            try (InputStream i = c.getInputStream(); FileOutputStream o = new FileOutputStream(part, continua)) {
                byte[] b = new byte[64 * 1024];
                for (int n; (n = i.read(b)) > 0; ) {
                    if (stop.get()) throw new Oprita();
                    o.write(b, 0, n);
                    de += n;
                    if (de > octeti) throw new IOException("Fișierul de pe server e altul decât cel așteptat.");
                    p.gata(de);
                }
                o.getFD().sync();
            }
            if (de != octeti) throw new IOException("Descărcarea s-a întrerupt. Apasă din nou și continuă de unde a rămas.");
        } finally {
            c.disconnect();
        }
    }

    private static String amprenta(File f) throws IOException {
        try (InputStream i = new FileInputStream(f)) {
            MessageDigest d = MessageDigest.getInstance("SHA-256");
            byte[] b = new byte[64 * 1024];
            for (int n; (n = i.read(b)) > 0; ) d.update(b, 0, n);
            StringBuilder s = new StringBuilder();
            for (byte x : d.digest()) s.append(String.format("%02x", x));
            return s.toString();
        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(e);
        }
    }
}
