package com.ttr.map.proba;

import java.util.Locale;

/** Scrie o cerere făcută de codul Android, ca testul din TypeScript să o desfacă, și verifică ritmul trimiterilor. */
public class ProbaDistribuire {
    static void sigur(boolean b, String ce) {
        if (!b) System.out.println("GRESIT " + ce);
    }

    public static void main(String[] a) throws Exception {
        Locale.setDefault(new Locale("ro", "RO"));
        Distribuire d = new Distribuire(a[0], "SCRIERE", "VFJBU0VV");
        sigur(!d.eTimpul(0, false), "fără poziție nu are ce trimite");
        d.pozitie(new double[] { 25, 45, 80, -1, -1, 5 });
        sigur(!d.eTimpul(0, false), "o poziție proastă nu se trimite");
        for (int i = 0; i < 3000; i++) d.pozitie(new double[] { 25.45 + i * 0.00013 + (i % 7) * 0.00001, 45.4 + Math.sin(i / 40.0) * 0.01, i % 50 == 3 ? 90 : 8, 1, -1, 1000 + i });
        sigur(d.eTimpul(0, false), "prima pleacă imediat");
        String c = d.cerere(0, 77, 64, false);
        sigur(!d.eTimpul(999_999, false), "una singură odată");
        d.raspuns(503, "");
        sigur(!d.eTimpul(59_000, false) && d.eTimpul(60_000, false), "după un eșec, încă un minut");
        sigur(d.cerere(60_000, 78, 64, false).contains("VFJBU0VV"), "traseul pleacă până ajunge");
        d.raspuns(200, "{\"ora\":1,\"cere\":false}");
        sigur(!d.eTimpul(9_999_999, false), "aceeași poziție nu se trimite de două ori");
        d.pozitie(new double[] { 25.9, 45.4, 8, 1, -1, 9000 });
        sigur(!d.eTimpul(179_000, false) && d.eTimpul(180_000, false), "la două minute din mers");
        sigur(!d.eTimpul(359_000, true) && d.eTimpul(360_000, true), "la cinci minute când stai");
        String gata = d.cerere(400_000, 79, 64, true);
        sigur(!gata.contains("VFJBU0VV") && gata.contains("\"ore\":12"), "la final, fără traseu");
        d.raspuns(200, "{\"cere\":true}");
        d.pozitie(new double[] { 25.95, 45.4, 8, 1, -1, 9999 });
        sigur(d.cerere(900_000, 80, 64, false).contains("VFJBU0VV"), "traseul din nou, dacă serverul îl cere");
        d.raspuns(410, "");
        sigur(!d.eTimpul(99_999_999, false) && !d.areCeTrimite(), "după oprire, nimic");
        System.out.println(c);
    }
}
