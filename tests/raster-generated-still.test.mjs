import assert from "node:assert/strict";
import test from "node:test";
import * as raster from "../prototype/js/raster-corpus.mjs";
import * as proxy from "../prototype/js/raster-source-frames.mjs";

function depthEntry() {
  return {
    id: "generated-depth",
    structuralClass: "3d-animation",
    source: {
      kind: "generated-plate",
      generatorId: "synthetic-3d-orbit",
      sha256: "693d8907cd856d36d31633ddca3ab8df7137049638070a5c832c796355264866",
      origin: "V64 synthetic depth plate",
      license: "CC0-1.0",
      framerate: 24,
      videoFilter: "scale=640:360:flags=neighbor,zoompan=z='1.04+0.035*sin(on*PI/30)':x='iw/2-(iw/zoom/2)+8*sin(on*PI/19)':y='ih/2-(ih/zoom/2)+5*cos(on*PI/23)':d=1:s=640x360:fps=24"
    },
    grid: { columns: 40, rows: 11 },
    paletteDepth: 16,
    paletteAsset: "V64-P256-CANDIDATE-1",
    cadence: "12",
    maximumSeconds: 2,
    temporalStability: 0.48
  };
}

test("generated depth plate produces deterministic motion for both palettes", () => {
  assert.equal(typeof raster.analyzeRasterEntry, "function");
  const entry = depthEntry();
  const baseline = raster.analyzeRasterEntry(entry);
  assert.equal(baseline.frames.length, 24);
  assert.equal(baseline.sourceSha256, entry.source.sha256);
  assert.equal(baseline.analysisMetrics.comparedCells, 23 * 40 * 11);
  assert.ok(baseline.analysisMetrics.changedCells > 0);
  assert.deepEqual(raster.analyzeRasterEntry(entry).frames, baseline.frames);

  const candidate = raster.analyzeRasterEntry({
    ...entry,
    paletteAsset: "V64-P256-HYPERREAL-CANDIDATE-3"
  });
  assert.equal(candidate.frames.length, 24);
  assert.equal(candidate.sourceSha256, baseline.sourceSha256);
  assert.notDeepEqual(candidate.frames, baseline.frames);
});

test("generated proxy frames follow the requested duration and retain motion", () => {
  assert.equal(typeof proxy.decodeRasterEntryProxyFrames, "function");
  const entry = depthEntry();
  const full = proxy.decodeRasterEntryProxyFrames(entry);
  assert.equal(full.frames.length, 24);
  assert.ok(full.frames.some((frame) => !frame.equals(full.frames[0])));
  const short = proxy.decodeRasterEntryProxyFrames({ ...entry, maximumSeconds: 0.5 });
  assert.equal(short.frames.length, 6);
  assert.deepEqual(short.frames, full.frames.slice(0, 6));
});

test("generated plates require a deterministic video treatment", () => {
  assert.equal(typeof raster.validateRasterCorpusManifest, "function");
  const entry = depthEntry();
  delete entry.source.videoFilter;
  assert.throws(() => raster.validateRasterCorpusManifest({
    format: raster.RASTER_CORPUS_MANIFEST_VERSION,
    id: "generated-still-regression",
    title: "Generated still regression",
    scope: "Generated plate treatment validation",
    entries: [entry]
  }), /deterministic still treatment/);
});
