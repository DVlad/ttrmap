package com.ttr.map.proba;

/** Unde ești pe traseu. Aceeași regulă ca în src/urmarire.ts, fără nimic din Android, ca să se poată testa. */
final class Urmarire {
    private static final double R = 6371008.8;
    private static final double RAD = Math.PI / 180;

    final double[] lon;
    final double[] lat;
    final double[] dist;
    final double lungime;
    private final double prag;

    double parcurs;
    double abatere;
    boolean afara;
    boolean inceput;
    private int rele;
    private int bune;
    private int gi;
    private double gt;

    Urmarire(double[] lon, double[] lat, double prag) {
        this.lon = lon;
        this.lat = lat;
        this.prag = prag;
        dist = new double[lon.length];
        for (int i = 1; i < lon.length; i++) {
            double x = (lon[i] - lon[i - 1]) * Math.cos((lat[i] + lat[i - 1]) / 2 * RAD);
            dist[i] = dist[i - 1] + Math.hypot(x, lat[i] - lat[i - 1]) * RAD * R;
        }
        lungime = lon.length == 0 ? 0 : dist[lon.length - 1];
    }

    boolean areTraseu() {
        return lon.length > 1;
    }

    private int laDistanta(double d) {
        int a = 0;
        int b = dist.length - 1;
        while (a < b) {
            int m = (a + b + 1) >>> 1;
            if (dist[m] <= d) a = m;
            else b = m - 1;
        }
        return a;
    }

    /** Cel mai apropiat loc de pe segmentul ab: { cât din el, distanța în metri }. */
    static double[] peSegment(double x, double y, double ax, double ay, double bx, double by) {
        double k = Math.cos(y * RAD);
        double ux = (bx - ax) * k;
        double uy = by - ay;
        double px = (x - ax) * k;
        double py = y - ay;
        double l2 = ux * ux + uy * uy;
        double t = l2 > 0 ? Math.max(0, Math.min(1, (px * ux + py * uy) / l2)) : 0;
        return new double[] { t, Math.hypot(px - ux * t, py - uy * t) * RAD * R };
    }

    private double cauta(double x, double y, double de, double pana) {
        double bun = Double.MAX_VALUE;
        double scor = Double.MAX_VALUE;
        for (int i = laDistanta(Math.max(0, de)); i < lon.length - 1 && dist[i] <= pana; i++) {
            double[] q = peSegment(x, y, lon[i], lat[i], lon[i + 1], lat[i + 1]);
            double t = q[0];
            double d = q[1];
            double salt = inceput ? dist[i] + (dist[i + 1] - dist[i]) * t - parcurs : 0;
            double s = d + (pana < Double.MAX_VALUE ? (salt < 0 ? -salt * 0.1 : salt * 0.02) : 0);
            if (s < scor - 0.01) {
                scor = s;
                bun = d;
                gi = i;
                gt = t;
            }
        }
        return bun;
    }

    void pozitie(double x, double y, double precizie) {
        if (!areTraseu()) return;
        double d = inceput ? cauta(x, y, parcurs - 60, parcurs + 400) : cauta(x, y, 0, Double.MAX_VALUE);
        if (inceput && d > prag) {
            int i = gi;
            double t = gt;
            double tot = cauta(x, y, 0, Double.MAX_VALUE);
            if (tot <= prag / 2) {
                d = tot;
            } else {
                gi = i;
                gt = t;
            }
        }
        abatere = d;
        boolean pe = d <= prag + Math.min(precizie, 50) / 2;
        if (pe) {
            parcurs = dist[gi] + (dist[gi + 1] - dist[gi]) * gt;
            inceput = true;
        }
        if (precizie <= 60) {
            if (pe) {
                bune++;
                rele = 0;
            } else {
                rele++;
                bune = 0;
            }
        }
        if (rele >= 2) afara = true;
        else if (bune >= 2) afara = false;
    }

    boolean ajuns() {
        return inceput && !afara && lungime - parcurs < 25;
    }

    /** Poziția simulată la distanța d. Între 30% și 40% din drum o ia pe alături, ca să se audă alarma. */
    double[] simulat(double d) {
        int i = Math.min(laDistanta(Math.min(d, lungime)), lon.length - 2);
        double l = dist[i + 1] - dist[i];
        double t = l > 0 ? Math.min(1, (Math.min(d, lungime) - dist[i]) / l) : 0;
        double abate = d > lungime * 0.3 && d < lungime * 0.4 ? 0.0018 : 0;
        return new double[] { lon[i] + (lon[i + 1] - lon[i]) * t, lat[i] + (lat[i + 1] - lat[i]) * t + abate };
    }
}
