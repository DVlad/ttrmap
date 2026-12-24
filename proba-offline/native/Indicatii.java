package com.ttr.map.proba;

import java.util.ArrayList;
import java.util.List;

/** Când se spune ce faci la intersecție. Lista o face pagina (src/indicatii.ts), aici se hotărăște doar momentul. */
final class Indicatii {
    /** Cam un minut de mers. */
    static final double DIN_VREME = 80;
    static final double AICI = 15;

    static final class Indicatie {
        final double la;
        /** -1 stânga, 1 dreapta, 0 înainte. */
        final int parte;
        final String text;

        Indicatie(double la, int parte, String text) {
            this.la = la;
            this.parte = parte;
            this.text = text;
        }
    }

    static final class Anunt {
        final Indicatie i;
        /** 0 = ai ajuns la ea. */
        final int metri;

        Anunt(Indicatie i, int metri) {
            this.i = i;
            this.metri = metri;
        }

        String text() {
            return metri == 0 ? i.text : "În " + metri + " m, " + i.text.substring(0, 1).toLowerCase(java.util.Locale.ROOT) + i.text.substring(1);
        }

        /** Vocea citește „m” cum vrea. */
        String spus() {
            return metri == 0 ? i.text : text().replace(metri + " m,", metri + (metri < 20 ? " metri," : " de metri,"));
        }
    }

    private final List<Indicatie> lista;
    /** Pentru fiecare: 0 nimic, 1 spusă din vreme, 2 spusă la intersecție. */
    private final int[] spuse;

    Indicatii(List<Indicatie> lista) {
        this.lista = new ArrayList<>(lista);
        spuse = new int[lista.size()];
    }

    /** Ce e de spus acum, sau null. În afara traseului tace: distanțele nu mai înseamnă nimic. */
    Anunt verifica(Urmarire u) {
        if (!u.areTraseu() || !u.inceput || u.afara) return null;
        for (int k = 0; k < spuse.length; k++) {
            Indicatie i = lista.get(k);
            double d = i.la - u.parcurs;
            // Doar următoarea: cea de după ea s-ar încurca cu ea.
            if (d < -AICI) continue;
            if (d > DIN_VREME) return null;
            if (d <= AICI) {
                if (spuse[k] == 2) continue;
                spuse[k] = 2;
                return new Anunt(i, 0);
            }
            if (spuse[k] > 0) return null;
            spuse[k] = 1;
            return new Anunt(i, (int) Math.max(10, Math.round(d / 10) * 10));
        }
        return null;
    }
}
