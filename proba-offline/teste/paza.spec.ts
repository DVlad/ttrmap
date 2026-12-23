import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, it } from "vitest";

const areJava = !spawnSync("javac", ["-version"]).error;

// Regulile din Java care nu au pereche în TypeScript: când dispare GPS-ul și când stai pe loc.
it.skipIf(!areJava)("paza GPS-ului", () => {
  const dosar = mkdtempSync(join(tmpdir(), "paza-"));
  execFileSync("javac", ["-d", dosar, "native/Paza.java", "native/Urmarire.java", "teste/java/ProbaPaza.java"]);
  const r = spawnSync("java", ["-cp", dosar, "com.ttr.map.proba.ProbaPaza"], { encoding: "utf8" });
  expect(r.stdout).not.toContain("GRESIT");
  expect(r.status).toBe(0);
}, 60000);
