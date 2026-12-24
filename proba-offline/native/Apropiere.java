package com.ttr.map.proba;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/** Când te apropii de un eveniment raportat. Aceeași regulă ca `treceri` din src/evenimente.ts. */
final class Apropiere {
    static final double PE_TRASEU = 60;
    static final double INAINTE = 300;
    /** Fără traseu nu știm încotro mergi, deci contează doar distanța. */
    static final double IN_JUR = 200;

    static final class Eveniment {
        final String id;
        final double lon;
        final double lat;
        final String nume;
        final String nota;
        /** Făcut de tine în tura asta: știi deja de el. */
        final boolean meu;

        Eveniment(String id, double lon, double lat, String nume, String nota, boolean meu) {
            this.id = id;
            this.lon = lon;
            this.lat = lat;
            this.nume = nume;
            this.nota = nota;
            this.meu = meu;
        }
    }

    static final class Anunt {
        final Eveniment e;
        final int metri;

        Anunt(Eveniment e, double metri) {
            this.e = e;
            this.metri = (int) Math.max(0, Math.round(metri / 10) * 10);
        }
    }

    private static final class Trecere {
        final String cheie;
        final Eveniment e;
        final double la;

        Trecere(String cheie, Eveniment e, double la) {
            this.cheie = cheie;
            this.e = e;
            this.la = la;
        }
    }

    private final Set<String> spuse = new HashSet<>();
    private final Set<String> stiute = new HashSet<>();
    private final List<Trecere> treceri = new ArrayList<>();

    /**
     * `dinMers`: lista s-a schimbat în timpul turei. Ce ai raportat tu acum, aici, nu se mai anunță;
     * ce au raportat alții se anunță oricât de aproape ar fi.
     */
    void pune(Urmarire u, List<Eveniment> l, boolean dinMers) {
        treceri.clear();
        for (Eveniment e : l) {
            boolean nou = dinMers && e.meu && !stiute.contains(e.id);
            stiute.add(e.id);
            if (!u.areTraseu()) {
                treceri.add(new Trecere(e.id, e, 0));
                if (nou) spuse.add(e.id);
                continue;
            }
            int k = 0;
            double min = Double.MAX_VALUE;
            double la = 0;
            for (int i = 0; i <= u.lon.length - 1; i++) {
                double[] q = i < u.lon.length - 1 ? Urmarire.peSegment(e.lon, e.lat, u.lon[i], u.lat[i], u.lon[i + 1], u.lat[i + 1]) : null;
                if (q != null && q[1] <= PE_TRASEU) {
                    if (q[1] < min) {
                        min = q[1];
                        la = u.dist[i] + (u.dist[i + 1] - u.dist[i]) * q[0];
                    }
                } else if (min < Double.MAX_VALUE) {
                    String cheie = e.id + "#" + k++;
                    treceri.add(new Trecere(cheie, e, la));
                    if (nou && Math.abs(la - u.parcurs) <= INAINTE + 20) spuse.add(cheie);
                    min = Double.MAX_VALUE;
                }
            }
        }
    }

    /** Evenimentul de anunțat acum, o singură dată pentru fiecare trecere, sau null. */
    Anunt verifica(Urmarire u, double lon, double lat) {
        Trecere bun = null;
        double cat = Double.MAX_VALUE;
        for (Trecere t : treceri) {
            if (spuse.contains(t.cheie)) continue;
            double d;
            if (u.areTraseu()) {
                if (!u.inceput || u.afara) return null;
                d = t.la - u.parcurs;
                if (d < -20 || d > INAINTE) continue;
            } else {
                d = Urmarire.peSegment(lon, lat, t.e.lon, t.e.lat, t.e.lon, t.e.lat)[1];
                if (d > IN_JUR) continue;
            }
            if (d < cat) {
                cat = d;
                bun = t;
            }
        }
        if (bun == null) return null;
        spuse.add(bun.cheie);
        return new Anunt(bun.e, cat);
    }
}
