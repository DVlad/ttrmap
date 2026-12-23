import com.onthegomap.planetiler.*;
import com.onthegomap.planetiler.config.*;
import com.onthegomap.planetiler.reader.*;
import com.onthegomap.planetiler.reader.osm.*;
import java.nio.file.Path;
import java.util.List;

/**
 * Harta unui masiv, dintr-un singur extract OSM: teren, ape, drumuri, poteci, trasee marcate, repere.
 *
 * Rulare: java -Xmx3g -cp planetiler.jar Harta.java --osm=romania.osm.pbf --bounds=24.2,45.3,25.0,45.75 --out=fagaras.pmtiles
 */
public class Harta implements Profile {
  record Traseu(long id, String simbol, String nume) implements OsmRelationInfo {}

  @Override
  public List<OsmRelationInfo> preprocessOsmRelation(OsmElement.Relation r) {
    if (!r.hasTag("type", "route") || !r.hasTag("route", "hiking", "foot")) return null;
    return List.of(new Traseu(r.id(), r.getString("osmc:symbol"), r.getString("name")));
  }

  @Override
  public void processFeature(SourceFeature f, FeatureCollector c) {
    if (f.canBePolygon()) suprafete(f, c);
    if (f.canBeLine()) linii(f, c);
    repere(f, c);
  }

  private static void suprafete(SourceFeature f, FeatureCollector c) {
    if (f.hasTag("natural", "water") || f.hasTag("waterway", "riverbank") || f.hasTag("landuse", "reservoir")) {
      c.polygon("apa").setMinZoom(8).setMinPixelSize(1);
      if (f.hasTag("name")) {
        c.pointOnSurface("nume_apa").setMinZoom(12).setAttr("nume", f.getTag("name"));
      }
      return;
    }
    String fel = f.hasTag("natural", "wood") || f.hasTag("landuse", "forest") ? "padure"
      : f.hasTag("natural", "scrub", "heath") ? "tufis"
      : f.hasTag("natural", "grassland", "fell") || f.hasTag("landuse", "meadow", "grass", "pasture") ? "pajiste"
      : f.hasTag("natural", "bare_rock", "scree", "shingle") ? "stanca"
      : f.hasTag("landuse", "residential", "commercial", "industrial", "retail") ? "localitate"
      : null;
    if (fel != null) c.polygon("teren").setMinZoom(8).setMinPixelSize(2).setAttr("fel", fel);
  }

  private static void linii(SourceFeature f, FeatureCollector c) {
    if (f.hasTag("waterway", "river", "stream", "canal")) {
      boolean rau = f.hasTag("waterway", "river");
      c.line("curs_apa").setMinZoom(rau ? 8 : 12).setAttr("fel", rau ? "rau" : "parau").setAttr("nume", f.getTag("name"));
    }
    int loc = 0;
    for (var m : f.relationInfo(Traseu.class)) {
      Traseu t = m.relation();
      c.line("traseu").setMinZoom(8).setAttr("simbol", t.simbol()).setAttr("nume", t.nume())
        // Pe aceeași potecă pot sta mai multe marcaje: `loc` le desenează unul lângă altul.
        .setAttr("loc", loc++);
    }
    if (!f.hasTag("highway") || f.hasTag("area", "yes")) return;
    String h = f.getString("highway");
    switch (h) {
      case "motorway", "trunk", "primary", "secondary" -> drum(f, c, "mare", 8);
      case "tertiary", "unclassified", "residential", "living_street" -> drum(f, c, "mic", 11);
      case "track", "service" -> drum(f, c, "forestier", 12);
      case "path", "footway", "steps", "bridleway", "via_ferrata" ->
        c.line("drum").setMinZoom(12).setAttr("fel", "poteca").setAttr("sac", f.getTag("sac_scale"));
      default -> { }
    }
  }

  private static void drum(SourceFeature f, FeatureCollector c, String fel, int zoom) {
    c.line("drum").setMinZoom(zoom).setAttr("fel", fel).setAttr("nume", f.getTag("ref", f.getTag("name")));
  }

  private static void repere(SourceFeature f, FeatureCollector c) {
    if (f.isPoint() && f.hasTag("place", "city", "town", "village", "hamlet") && f.hasTag("name")) {
      boolean oras = f.hasTag("place", "city", "town");
      c.point("localitate").setMinZoom(oras ? 8 : f.hasTag("place", "village") ? 10 : 12)
        .setAttr("nume", f.getTag("name")).setAttr("oras", oras);
    }
    String fel = f.hasTag("natural", "peak") ? "varf"
      : f.hasTag("natural", "saddle") || f.hasTag("mountain_pass", "yes") ? "sa"
      : f.hasTag("tourism", "alpine_hut", "chalet") ? "cabana"
      : f.hasTag("tourism", "wilderness_hut") || f.hasTag("amenity", "shelter") ? "refugiu"
      : f.hasTag("natural", "spring") || f.hasTag("amenity", "drinking_water") ? "izvor"
      : f.hasTag("emergency", "mountain_rescue") || f.hasTag("amenity", "mountain_rescue") ? "salvamont"
      : null;
    if (fel == null || !(f.isPoint() || f.canBePolygon())) return;
    // Multe cabane sunt desenate în OSM ca suprafață, nu ca punct.
    var p = f.isPoint() ? c.point("reper") : c.pointOnSurface("reper");
    Double ele = null;
    try { ele = Double.valueOf(f.getString("ele").replace(',', '.').replaceAll("[^0-9.]", "")); } catch (RuntimeException e) { /* fără altitudine */ }
    int zoom = switch (fel) {
      case "varf" -> ele != null && ele >= 2400 ? 9 : ele != null && ele >= 2000 ? 11 : 13;
      case "cabana", "refugiu", "salvamont" -> 11;
      default -> 13;
    };
    p.setMinZoom(zoom).setBufferPixels(32).setAttr("fel", fel).setAttr("nume", f.getTag("name"))
      .setAttr("alt", ele == null ? null : (long) Math.round(ele))
      .setSortKeyDescending(ele == null ? 0 : (int) Math.round(ele));
  }

  @Override
  public List<VectorTile.Feature> postProcessLayerFeatures(String strat, int z, List<VectorTile.Feature> l) throws com.onthegomap.planetiler.geo.GeometryException {
    return switch (strat) {
      case "drum", "traseu", "curs_apa" -> FeatureMerge.mergeLineStrings(l, 0.5, 0.1, 4);
      case "teren", "apa" -> z < 14 ? FeatureMerge.mergeOverlappingPolygons(l, 1) : l;
      default -> l;
    };
  }

  @Override public String name() { return "TTR Hartă, probă offline"; }
  @Override public String attribution() { return "© OpenStreetMap contributors"; }

  public static void main(String[] a) throws Exception {
    Arguments arg = Arguments.fromArgsOrConfigFile(a);
    Planetiler.create(arg).setProfile(new Harta())
      .addOsmSource("osm", Path.of(arg.getString("osm", "extractul OSM", "romania.osm.pbf")))
      .overwriteOutput(Path.of(arg.getString("out", "fișierul rezultat", "harta.pmtiles")))
      .run();
  }
}
