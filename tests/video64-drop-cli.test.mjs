import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import process from "node:process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const cliPath = fileURLToPath(new URL("../apps/video64-drop/cli.mjs", import.meta.url));

test("the CLI exposes deterministic collision-safe queue planning", () => {
  const result = spawnSync(process.execPath, [
    cliPath,
    "plan",
    "/one/movie.mp4",
    "/two/movie.mkv",
    "/three/movie.webm",
    "--output-directory",
    "/tmp/video64-drop-plan",
    "--fps",
    "24",
    "--columns",
    "80",
    "--palette",
    "32",
    "--glyphs",
    "32",
    "--profile",
    "balanced"
  ], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
  const queue = JSON.parse(result.stdout);
  assert.equal(queue.format, "VIDEO64-DROP-QUEUE-1");
  assert.deepEqual(queue.jobs.map((job) => job.id), [
    "drop-0001",
    "drop-0002",
    "drop-0003"
  ]);
  assert.deepEqual(queue.jobs.map((job) => job.outputPath), [
    "/tmp/video64-drop-plan/movie.v64",
    "/tmp/video64-drop-plan/movie.2.v64",
    "/tmp/video64-drop-plan/movie.3.v64"
  ]);
  assert.deepEqual(queue.settings, {
    fps: "24",
    columns: 80,
    palette: 32,
    glyphs: 32,
    profile: "balanced"
  });
});

test("the CLI plan command rejects an empty queue", () => {
  const result = spawnSync(process.execPath, [cliPath, "plan"], { encoding: "utf8" });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /at least one input/i);
});


test("inspect and estimate use the video duration of Matroska with trailing audio", () => {
  const directory = mkdtempSync(join(tmpdir(), "v64-duration-test-"));
  try {
    const input = join(directory, "trailing-audio.mkv");
    const generated = spawnSync("ffmpeg", [
      "-v", "error", "-y",
      "-f", "lavfi", "-i", "testsrc2=size=64x48:rate=24:duration=0.5",
      "-f", "lavfi", "-i", "sine=frequency=440:duration=4",
      "-c:v", "ffv1", "-c:a", "pcm_s16le", input
    ], { encoding: "utf8" });
    assert.equal(generated.status, 0, generated.stderr);
    const inspect = spawnSync(process.execPath, [cliPath, "inspect", input], { encoding: "utf8" });
    assert.equal(inspect.status, 0, inspect.stderr);
    assert.equal(JSON.parse(inspect.stdout).source.durationSeconds, 0.5);
    const estimate = spawnSync(process.execPath, [
      cliPath, "estimate", input,
      "--columns", "8", "--sample-seconds", "0.25", "--sample-count", "3"
    ], { encoding: "utf8" });
    assert.equal(estimate.status, 0, estimate.stderr);
    const report = JSON.parse(estimate.stdout);
    assert.deepEqual(report.samplePlan.offsets, [0, 0.125, 0.25]);
    assert.equal(report.samples.length, 3);
    assert.ok(report.samples.every((sample) => sample.frames > 0));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});
