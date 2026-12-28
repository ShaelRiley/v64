import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as raster from "../prototype/js/raster-corpus.mjs";
import * as proxy from "../prototype/js/raster-source-frames.mjs";

const tranche = JSON.parse(readFileSync(new URL("../bench/corpus/human-raster-tranche-2-manifest.json", import.meta.url), "utf8"));

for (const group of ["depth-40", "monochrome-40", "screen-40"]) {
  test(`${group} retains deterministic motion across both palettes`, () => {
    assert.equal(typeof raster.analyzeRasterEntry, "function");
    const pair = tranche.entries.filter((entry) => entry.review.group === group);
    assert.equal(pair.length, 2);
    assert.notEqual(pair[0].paletteAsset, pair[1].paletteAsset);
    const results = pair.map((entry) => {
      assert.equal(entry.source.kind, "generated-plate");
      const result = raster.analyzeRasterEntry(entry);
      assert.equal(result.frames.length, 24, entry.id);
      assert.equal(result.sourceSha256, entry.source.sha256);
      assert.equal(result.analysisMetrics.comparedCells, 23 * 40 * 11);
      assert.ok(result.analysisMetrics.changedCells > 0, entry.id);
      assert.deepEqual(raster.analyzeRasterEntry(entry).frames, result.frames);
      return result;
    });
    assert.equal(results[0].sourceSha256, results[1].sourceSha256);
    assert.notDeepEqual(results[0].frames, results[1].frames);
  });

  test(`${group} proxy frames retain motion and respect shorter durations`, () => {
    assert.equal(typeof proxy.decodeRasterEntryProxyFrames, "function");
    const entry = tranche.entries.find((item) => item.id === `${group}-baseline`);
    assert.ok(entry);
    const full = proxy.decodeRasterEntryProxyFrames(entry);
    assert.equal(full.frames.length, 24);
    assert.equal(full.sourceSha256, entry.source.sha256);
    assert.ok(full.frames.some((frame) => !frame.equals(full.frames[0])));
    assert.deepEqual(proxy.decodeRasterEntryProxyFrames(entry).frames, full.frames);
    const short = proxy.decodeRasterEntryProxyFrames({ ...entry, maximumSeconds: 0.5 });
    assert.equal(short.frames.length, 6);
    assert.deepEqual(short.frames, full.frames.slice(0, 6));
  });
}

test("generated plates require deterministic video treatment", () => {
  assert.equal(typeof raster.validateRasterCorpusManifest, "function");
  const manifest = raster.validateRasterCorpusManifest(tranche);
  const entry = manifest.entries.find((item) => item.source.kind === "generated-plate");
  assert.ok(entry);
  delete entry.source.videoFilter;
  assert.throws(() => raster.validateRasterCorpusManifest(manifest),
    /deterministic still treatment/);
});
