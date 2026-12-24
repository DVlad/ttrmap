package com.ttr.map.proba;

/** Rulată de teste/paza.spec.ts. */
public final class ProbaPaza {
    static final double M = 1 / 111195.0;
    static int gresite;

    static void cere(boolean b, String ce) {
        if (!b) gresite++;
        System.out.println((b ? "ok " : "GRESIT ") + ce);
    }

    public static void main(String[] a) {
        // Mers: 1 m/s, o poziție la 3 s, o oră. Nu trebuie să pară nici oprit, nici pierdut.
        Paza p = new Paza(3000, 0);
        boolean stat = false;
        boolean semn = false;
        for (long t = 3000; t < 3600_000; t += 3000) {
            p.pozitie(t, 25, 45 + t / 1000.0 * M, 8);
            stat |= p.stai;
            semn |= p.verifica(t) != Paza.Semn.NIMIC;
        }
        cere(!stat && !semn, "la mers GPS-ul rămâne des și nu se dă nicio alertă");

        // Urcuș greu, 0,25 m/s.
        p = new Paza(3000, 0);
        stat = false;
        for (long t = 3000; t < 1800_000; t += 3000) {
            p.pozitie(t, 25, 45 + t / 4000.0 * M, 8);
            stat |= p.stai;
        }
        cere(!stat, "la urcuș foarte lent GPS-ul rămâne des");

        // Pauză de masă, cu tremurat de 10 m.
        p = new Paza(3000, 0);
        long t = 0;
        while (t < 10 * 60_000 && !p.stai) p.pozitie(t += 3000, 25, 45 + (t % 2 == 0 ? 10 : 0) * M, 12);
        cere(p.stai && t >= 180_000 && t < 190_000, "după trei minute pe loc GPS-ul merge rar");
        cere(p.interval() == 15_000, "rar înseamnă la 15 s");
        p.miscare(t);
        cere(p.interval() == 3000, "mișcarea îl face iar des");
        long de = t;
        while (!p.stai) p.pozitie(t += 3000, 25, 45, 12);
        cere(t - de >= 60_000 && t - de < 66_000, "dacă a fost doar o mișcare, revine la rar după un minut");
        p.pozitie(t += 15_000, 25, 45 + 40 * M, 12);
        cere(!p.stai, "și fără senzor, 40 m parcurși îl fac des");

        // Semnal pierdut.
        int pierdut = 0;
        int cereri = 0;
        long primul = 0;
        for (long s = t + 15_000; s <= t + 3600_000; s += 15_000) {
            p.pozitie(s, 25, 45, 400);
            Paza.Semn x = p.verifica(s);
            if (x == Paza.Semn.PIERDUT) {
                if (pierdut++ == 0) primul = s - t;
            } else if (x == Paza.Semn.CERE_DIN_NOU) cereri++;
        }
        cere(primul == 120_000, "anunț după două minute fără poziție bună, chiar dacă vin unele foarte slabe");
        cere(pierdut == 2, "două anunțuri, apoi tăcere");
        cere(cereri >= 15 && cereri <= 21, "GPS-ul e cerut din nou cam la trei minute: " + cereri);
        cere(p.pozitie(t + 3700_000, 25, 45, 10), "spune când a revenit");
        cere(!p.pozitie(t + 3703_000, 25, 45, 10), "o singură dată");

        // Pornire la rece.
        p = new Paza(3000, 0);
        cereri = 0;
        primul = 0;
        for (long s = 15_000; s < 290_000; s += 15_000) {
            Paza.Semn x = p.verifica(s);
            if (x == Paza.Semn.PIERDUT) primul = s;
            if (x == Paza.Semn.CERE_DIN_NOU) cereri++;
        }
        cere(primul == 180_000 && cereri == 0, "la pornire are răbdare trei minute și nu întrerupe căutarea");
        System.exit(gresite == 0 ? 0 : 1);
    }
}
