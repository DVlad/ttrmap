package com.ttr.map.proba;

/**
 * Păzește GPS-ul: observă când nu mai vin poziții și când stai pe loc.
 * Fără nimic din Android, ca să se poată testa. Orele sunt în ms de la pornirea telefonului.
 */
final class Paza {
    /** O poziție mai slabă de atât nu ajută la nimic, deci e ca și cum ar lipsi. */
    static final double PRECIZIE = 100;
    static final long STAI = 3 * 60_000;
    static final long RAR = 15_000;
    private static final double LOC = 25;
    private static final long TACERE = 2 * 60_000;
    private static final long PRIMA = 3 * 60_000;
    private static final long INCA_O_DATA = 10 * 60_000;

    enum Semn { NIMIC, CERE_DIN_NOU, PIERDUT }

    private final long interval;
    private long ultima;
    private long cerut;
    private long anuntat;
    private int anunturi;
    private long deCand;
    private double lon;
    private double lat;

    boolean areGps;
    /** Stai pe loc: GPS-ul poate merge mai rar. */
    boolean stai;
    /** Pauza dinaintea ultimei poziții bune. */
    long pauza;

    Paza(long interval, long acum) {
        this.interval = interval;
        ultima = cerut = acum;
    }

    long interval() {
        return stai ? Math.max(RAR, interval) : interval;
    }

    long tacere(long acum) {
        return acum - ultima;
    }

    /** Întoarce true dacă GPS-ul a revenit după ce am anunțat că lipsește. */
    boolean pozitie(long acum, double x, double y, double precizie) {
        if (precizie > PRECIZIE) return false;
        boolean revenit = anunturi > 0;
        pauza = areGps ? acum - ultima : 0;
        ultima = cerut = acum;
        anunturi = 0;
        if (!areGps || Urmarire.peSegment(x, y, lon, lat, lon, lat)[1] > Math.max(LOC, precizie)) {
            lon = x;
            lat = y;
            deCand = acum;
            stai = false;
        } else if (acum - deCand >= STAI) {
            stai = true;
        }
        areGps = true;
        return revenit;
    }

    /** Telefonul a simțit că ai pornit: GPS des un minut, cât să se vadă dacă pleci cu adevărat. */
    void miscare(long acum) {
        stai = false;
        deCand = acum - STAI + 60_000;
    }

    Semn verifica(long acum) {
        long t = acum - ultima;
        if (anunturi == 0 ? t >= (areGps ? TACERE : PRIMA) : anunturi == 1 && acum - anuntat >= INCA_O_DATA) {
            anunturi++;
            anuntat = acum;
            return Semn.PIERDUT;
        }
        // O cerere nouă întrerupe căutarea sateliților, deci nu prea des, mai ales la prima poziție.
        long rabdare = !areGps ? 5 * 60_000 : cerut == ultima ? Math.max(60_000, 4 * interval()) : 3 * 60_000;
        if (acum - cerut >= rabdare) {
            cerut = acum;
            return Semn.CERE_DIN_NOU;
        }
        return Semn.NIMIC;
    }
}
