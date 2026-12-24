package com.ttr.map.proba;

import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import javax.crypto.Cipher;
import javax.crypto.spec.GCMParameterSpec;
import javax.crypto.spec.SecretKeySpec;

/**
 * Locul văzut de cei de acasă: ce se trimite, sigilat, și când. Aceleași reguli ca în src/loc.ts și src/distribuie.ts;
 * înțelegerea cu serverul e în rapoarte/LOCURI.md. Fără Android aici, ca să se poată proba pe calculator.
 */
class Distribuire {
    static final int MAX = 400;
    static final int ORE = 48;
    static final int ORE_GATA = 12;
    /** Mai des ar ține radioul treaz și ar costa baterie; pentru cei de acasă ajunge. */
    static final long MERS = 120_000;
    static final long STAT = 300_000;

    final String secret;
    final String scriere;
    private final String traseu;
    private final List<double[]> urma = new ArrayList<>();
    private double pas = 15;
    private double[] ultima;
    private double trimisa;
    private long incercat = Long.MIN_VALUE / 2;
    private int esecuri;
    private boolean cuTraseu = true;
    private double inDrum;
    boolean merge;
    boolean oprit;

    Distribuire(String secret, String scriere, String traseu) {
        this.secret = secret;
        this.scriere = scriere;
        this.traseu = traseu;
    }

    /** lon, lat, precizie, …, ora (ms), ca în NavigatieService.urma. */
    void pozitie(double[] p) {
        if (p[2] > 50) return;
        ultima = p;
        double[] u = urma.isEmpty() ? null : urma.get(urma.size() - 1);
        if (u != null && metri(u[0], u[1], p[0], p[1]) < pas) return;
        urma.add(p);
        if (urma.size() <= MAX) return;
        List<double[]> rare = new ArrayList<>();
        for (int i = 0; i < urma.size(); i += 2) rare.add(urma.get(i));
        urma.clear();
        urma.addAll(rare);
        pas *= 2;
    }

    boolean eTimpul(long acum, boolean stai) {
        if (merge || oprit || ultima == null || ultima[5] <= trimisa) return false;
        return acum - incercat >= (esecuri > 0 ? Math.min(STAT, 60_000L * esecuri) : stai ? STAT : MERS);
    }

    boolean areCeTrimite() {
        return !oprit && ultima != null;
    }

    /** Corpul cererii. După el trebuie chemat `raspuns` sau `esec`. */
    String cerere(long acum, long ora, int baterie, boolean gata) throws GeneralSecurityException {
        merge = true;
        incercat = acum;
        inDrum = ultima[5];
        return "{\"id\":\"" + id(secret) + "\",\"scriere\":\"" + scriere + "\",\"nr\":" + ora + ",\"ore\":" + (gata ? ORE_GATA : ORE)
            + ",\"viu\":\"" + sigileaza(secret, "viu", viu(baterie, gata)) + "\"" + (cuTraseu ? ",\"traseu\":\"" + traseu + "\"" : "") + "}";
    }

    void raspuns(int cod, String corp) {
        merge = false;
        if (cod == 410 || cod == 403) oprit = true;
        else if (cod == 200) {
            cuTraseu = corp.contains("\"cere\":true");
            trimisa = inDrum;
            esecuri = 0;
        } else esecuri++;
    }

    private String viu(int baterie, boolean gata) {
        StringBuilder s = new StringBuilder();
        s.append(String.format(Locale.ROOT, "{\"t\":%.0f,\"lon\":%.5f,\"lat\":%.5f,\"p\":%d,\"b\":%d,\"gata\":%b,\"u\":[", ultima[5], ultima[0], ultima[1], Math.round(ultima[2]), baterie, gata));
        long x = 0;
        long y = 0;
        for (int i = 0; i < urma.size(); i++) {
            long a = Math.round(urma.get(i)[0] * 1e5);
            long b = Math.round(urma.get(i)[1] * 1e5);
            if (i > 0) s.append(',');
            s.append(a - x).append(',').append(b - y);
            x = a;
            y = b;
        }
        return s.append("]}").toString();
    }

    static double metri(double aLon, double aLat, double bLon, double bLat) {
        double x = Math.toRadians(bLon - aLon) * Math.cos(Math.toRadians((aLat + bLat) / 2));
        return Math.hypot(x, Math.toRadians(bLat - aLat)) * 6371008.8;
    }

    private static byte[] amprenta(String t) throws GeneralSecurityException {
        return MessageDigest.getInstance("SHA-256").digest(t.getBytes(StandardCharsets.UTF_8));
    }

    static String id(String secret) throws GeneralSecurityException {
        byte[] a = amprenta("ttr-loc-id:" + secret);
        StringBuilder s = new StringBuilder();
        for (int i = 0; i < 16; i++) s.append(String.format(Locale.ROOT, "%02x", a[i]));
        return s.toString();
    }

    static String sigileaza(String secret, String fel, String text) throws GeneralSecurityException {
        byte[] iv = new byte[12];
        new SecureRandom().nextBytes(iv);
        Cipher c = Cipher.getInstance("AES/GCM/NoPadding");
        c.init(Cipher.ENCRYPT_MODE, new SecretKeySpec(amprenta("ttr-loc-cheie:" + secret), "AES"), new GCMParameterSpec(128, iv));
        c.updateAAD(fel.getBytes(StandardCharsets.UTF_8));
        byte[] s = c.doFinal(text.getBytes(StandardCharsets.UTF_8));
        byte[] o = new byte[12 + s.length];
        System.arraycopy(iv, 0, o, 0, 12);
        System.arraycopy(s, 0, o, 12, s.length);
        return base64(o);
    }

    /** java.util.Base64 cere Android 8, iar cel al Android-ului nu există pe calculator. */
    static String base64(byte[] o) {
        String l = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        StringBuilder s = new StringBuilder((o.length + 2) / 3 * 4);
        for (int i = 0; i < o.length; i += 3) {
            int n = (o[i] & 255) << 16 | (i + 1 < o.length ? (o[i + 1] & 255) << 8 : 0) | (i + 2 < o.length ? o[i + 2] & 255 : 0);
            s.append(l.charAt(n >> 18)).append(l.charAt(n >> 12 & 63)).append(i + 1 < o.length ? l.charAt(n >> 6 & 63) : '=').append(i + 2 < o.length ? l.charAt(n & 63) : '=');
        }
        return s.toString();
    }
}
