package com.ttr.map.proba;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

/** Rulată de teste/indicatii.spec.ts. */
public final class ProbaIndicatii {
    static final double M = 1 / 111195.0;
    static int gresite;

    static void cere(boolean b, String ce) {
        if (!b) gresite++;
        System.out.println((b ? "ok " : "GRESIT ") + ce);
    }

    static Urmarire drum() {
        double[] lon = new double[101];
        double[] lat = new double[101];
        for (int i = 0; i <= 100; i++) {
            lon[i] = 25;
            lat[i] = 45 + i * 10 * M;
        }
        return new Urmarire(lon, lat, 50);
    }

    static List<String> mergi(Urmarire u, Indicatii n, double de, double pana, double pas, double lateral) {
        List<String> o = new ArrayList<>();
        for (double d = de; d <= pana; d += pas) {
            u.pozitie(25 + lateral * M * 1.414, 45 + d * M, 8);
            Indicatii.Anunt a = n.verifica(u);
            if (a != null) o.add(Math.round(d) + ": " + a.text());
        }
        return o;
    }

    public static void main(String[] a) {
        Indicatii.Indicatie st = new Indicatii.Indicatie(300, -1, "La stânga, pe triunghi roșu");
        Indicatii.Indicatie dr = new Indicatii.Indicatie(330, 1, "La dreapta, pe potecă");
        List<String> r = mergi(drum(), new Indicatii(Arrays.asList(st)), 0, 1000, 4, 0);
        cere(r.equals(Arrays.asList("220: În 80 m, la stânga, pe triunghi roșu", "288: La stânga, pe triunghi roșu")), "din vreme și la intersecție, câte o dată: " + r);

        r = mergi(drum(), new Indicatii(Arrays.asList(st, dr)), 0, 1000, 4, 0);
        cere(r.size() == 3 && r.get(2).endsWith("La dreapta, pe potecă") || r.size() == 4 && r.get(2).contains("În "), "a doua vine după prima: " + r);
        cere(Integer.parseInt(r.get(2).split(":")[0]) >= 288, "și nu înaintea ei");

        r = mergi(drum(), new Indicatii(Arrays.asList(st)), 0, 1000, 60, 0);
        cere(r.size() >= 1 && r.size() <= 2, "cu GPS rar tot se spune: " + r);

        r = mergi(drum(), new Indicatii(Arrays.asList(st)), 0, 1000, 4, 200);
        cere(r.isEmpty(), "în afara traseului tace");

        r = mergi(drum(), new Indicatii(Arrays.asList(st)), 400, 1000, 4, 0);
        cere(r.isEmpty(), "după repornire nu le spune pe cele trecute");

        cere(new Indicatii.Anunt(st, 80).spus().equals("În 80 de metri, la stânga, pe triunghi roșu"), "vocea spune metri");
        System.exit(gresite == 0 ? 0 : 1);
    }
}
