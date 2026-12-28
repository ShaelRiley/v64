# V64 implementation ledger

Updated: 2026-07-31

## Ground truth

- Authoritative design:
  [public V64 / Video64 Drop Google Doc](https://docs.google.com/document/d/1qP6a9f6OSggPun4t1wATHRrC1yPgLngblZwlZdrk1Tg/edit?usp=sharing)
- The project remains **Video 64** and encoded files remain `.v64`.
- The canonical source asset remains the complete 64-glyph Video 64 alphabet.
- The primary/default product encoder budget is 32 glyphs; 64 glyphs is an
  explicit additional option and 16 glyphs is research-only.
- Video 64 uses the attribution-preserving MIT License, SPDX identifier `MIT`,
  with `Copyright (c) 2026 Shael Riley`; forks and modification require no
  permission, while copies or substantial portions must retain the copyright
  and permission notice.
- Human developers, AI-assisted developers, and autonomous AI agents have
  equal standing to select projects and workflows, create forks, open issues,
  submit pull requests, and build independent implementations. Contributions
  are evaluated by evidence, provenance, security, compatibility, and
  reproducibility rather than contributor type.
- Public contributor invitation: GitHub issue
  [#4](https://github.com/ShaelRiley/v64/issues/4).
- ANSI Tube source inspected at release `v0.9.9`, commit `ee08e66`.
- Canonical ANSI Tube source blob: `core.js`
  `29fd2065612454a66a92e431213731c41d5dc28c`.
- No benchmark or build result belongs here until produced by a checked command.

## Phase 0 — canonical assets and palette

- [x] Preserve the 64 Video64 glyph names, 64 × 16 mask bytes, MSB-left order,
  and `8×16` geometry.
- [x] Emit deterministic glyph identities and atlas assets.
- [x] Preserve ANSI Tube's exact twelve Hyper Real anchors and its 1.60
  saturation / 1.12 contrast direction.
- [x] Run matched palette Candidates 2–6C through low-depth visual, temporal,
  monochrome, depth, screen-capture, and compression gates.
- [x] Freeze Candidate 6A as normative `V64-P256-1`.
- [x] Switch the executable palette default to `V64-P256-1`.

Normative `V64-P256-1` uses dark chroma `[4,77,90]`.

- 16-color prefix SHA-256:
  `e8d7b7de275b79acb403d17a97c4e7ef72ca16600a8f4f3ebdcba86099ce41cf`
- Complete palette SHA-256:
  `c03d23141eb33b80d79d1a7f3167eeb18ccf1f4f0c0f81572f269abd51317105`

Candidate 6A scored 5/5 for depth, 4.5/5 for monochrome hierarchy, and 5/5
for screen capture while using 1.673% fewer selected bytes than legacy
Candidate 1. Any palette-byte change requires a new normative identifier.

## Phase 1 — JavaScript proof codec

### Core container and video

- [x] Implement the v0.1 binary header and chunk framing.
- [x] Validate magic, version, feature bits, reserved fields, dimensions,
  cadence, palette depth, asset hashes, lengths, CRC-32, and bounded DEFLATE.
- [x] Implement keyframes, delta frames, repeat-frame spans, and a keyframe seek
  index.
- [x] Implement the canonical command set and deterministic dynamic-programming
  command selection.
- [x] Add deterministic raster ingest, rendering, CLI encode/decode/inspect/
  verify commands, and reproducible corpus benchmarking.
- [x] Complete deterministic CC0 coverage of all eleven required raster classes.
- [x] Add blind still/motion reviews with separately uploaded concealed keys.
- [x] Validate two-second group seeks in headless Chrome across cell state,
  subtitle planes, composite raster, audio windows, and viewport scanline phase.
- [x] Freeze two seconds as the maximum independent-group duration for the
  JavaScript proof profile.
- [x] Derive the maximum frame count from cadence: 48 frames at 24 fps, 24 at
  12 fps, 12 at 6 fps, and equivalent values for every supported cadence.
- [x] Add deterministic scene-cut scoring that may begin shorter independent
  groups without exceeding the cadence-derived two-second maximum.
- [x] Add explicit `compact`, `balanced`, and `quality` rate-distortion modes.
- [x] Complete the deterministic 16/32/64-glyph structural-corpus study.
- [x] Make 32 glyphs the executable default and primary optimization target.
- [x] Retain 64 glyphs as an explicit product option through `--glyphs 64`.
- [x] Restrict 16 glyphs to comparative research rather than ordinary product
  encoding.
- [x] Complete the human-raster 32/64 study with valid-file decoder timing,
  sampled allocations, and malformed-input resource-limit measurements.
- [x] Add deterministic `V64-ENCODER-PROFILE-1` metadata in optional `META`
  chunks and expose it through `inspect` and `verify`.
- [x] Complete the weighted combined structural/human grammar decision gate with
  direct Phase-1 versus Grammar B decoder-time, allocation, and source-surface
  measurements.
- [x] Replace the allocation-heavy Grammar B parse-then-apply benchmark path with
  a bounded transactional single-pass decoder.
- [ ] Freeze an entropy backend only after Rust/WebAssembly/native decoder cost
  and interoperability measurements.

Browser seek gate, workflow `30599518584`, checked code head
`a53109205a6effc0ab0e4c4bcf15ae8388ba88d0`:

- all 101 repository tests passed;
- artifact `8781381629`;
- four-second fixture: 1,500 bytes,
  `fb718b18ca33daee5626e2d3727e47f2393a3b8f74db5b38b20fcd40311aa1e1`;
- two 48-frame / two-second independent groups;
- 96 video frames, two keyframes, 12 repeat spans;
- two `SUBT` chunks covering all 96 subtitle frames;
- companion 48 kHz PCM: 192,000 samples,
  `8846750d2fe20c1c86ca9c3a37b1d6f28cf8471719e99e7d688fef3d9eec9310`;
- Chrome reproduced Node-derived cell, subtitle, composite, scanline, and PCM
  hashes for thirteen out-of-order seeks across eight unique frames;
- repeated targets were byte-stable and no prior-group state was carried across
  the two-second boundary.

Structural scene-cut / rate-distortion / glyph-budget gate, workflow
`30633411868`, checked code head
`2a802f851a716c83b4288820ec2e8632533ddd47`:

- complete repository suite passed;
- artifact `8794322086`;
- artifact ZIP SHA-256:
  `c7afbf5cb4c2a85a7e7cf9eefb57a3213983875c54e48bb73548bca033f16ed4`;
- full generated summary SHA-256:
  `afbaeef137c932602b14a234c8652b348184d46d63adbce221332fbc4755be00`;
- eleven deterministic CC0 structural classes;
- 72 frames per class, six configurations, 66 matched cases;
- every generated container passed ordinary verification;
- fixed 16 glyphs: 85,967 bytes, distortion 0.011532598;
- fixed 32 glyphs: 88,671 bytes, distortion 0.006832271;
- fixed 64 glyphs: 91,701 bytes, distortion 0.005947205;
- 16 → 32 cost 3.145% more bytes and reduced distortion 40.757%;
- 32 → 64 cost another 3.417% and reduced distortion 12.954%;
- 32 glyphs emerged as the fixed-budget knee;
- Grammar B plus group DEFLATE used 100,896 bytes versus 156,061 for Phase-1;
- Grammar B plus Zstandard used 104,852 bytes and canonical Huffman used
  418,966 bytes.

Human-raster 32-primary gate, workflow `30636581459`, checked code head
`df0708742300b344e522009a7d78a17e3f1e0359`:

- complete repository suite passed;
- artifact `8795660692`;
- artifact ZIP SHA-256:
  `c9209d2378fba31218ea39a49fa6e6d36873986dbd9553e1395156cb166238f6`;
- full generated summary SHA-256:
  `b381ed29dc1afb3920ec00ee5f41fde48f08e28ffac5ceb133f673a04df3f660`;
- ten original CC0 source/grid lanes normalized to `V64-P256-1`;
- four configurations and 40 verified `.v64` files;
- primary 32 balanced: 249,578 bytes, distortion 0.018299704;
- fixed 32 quality: 256,482 bytes, distortion 0.018015554;
- optional 64 quality: 274,904 bytes, distortion 0.017388208;
- adaptive 32/64 quality selected 32 on all 480 frames and exactly matched the
  fixed-32 quality result;
- fixed 64 quality cost 7.183% more bytes than fixed 32 quality for only 3.482%
  lower distortion;
- balanced 32 used 2.766% fewer bytes than quality 32 for only 1.553% more
  distortion;
- worst valid-file decode p95: 18.206 ms;
- largest sampled heap delta: 16,420,128 bytes;
- largest sampled ArrayBuffer delta: 2,859,280 bytes;
- all seven malformed classes were rejected;
- worst hostile-input p95: 1.682 ms;
- worst hostile sampled heap delta: 129,336 bytes;
- worst hostile sampled ArrayBuffer delta: 920,753 bytes;
- Phase-1 plus group DEFLATE used 874,752 bytes;
- Grammar B plus group DEFLATE used 881,164 bytes, making Grammar B 0.733%
  larger on the human corpus;
- Grammar B plus Zstandard used 912,638 bytes and canonical Huffman used
  988,292 bytes;
- raw DEFLATE remains 3.449% smaller than Zstandard on these human groups.

Decision: 32 glyphs is frozen as the primary/default JavaScript encoder budget,
64 remains the explicit full-alphabet option, balanced is the ordinary target,
and final grammar selection is reopened because the structural and human
corpora disagree slightly.

Optimized combined grammar gate, workflow `30642213125`, checked code head
`af688fc6d93e25b91af62bf7d0cc349b2ae26363`:

- complete repository suite and both source-corpus rebuilds passed;
- artifact `8797976278`;
- artifact ZIP SHA-256:
  `804506cde3f28a7c969bba43a5a02838b434ea6dd6d766625724c9563c2d035b`;
- structural Phase-1/Grammar B group-DEFLATE bytes: 155,992 / 100,761,
  a 35.406% Grammar B saving;
- human Phase-1/Grammar B group-DEFLATE bytes: 874,752 / 881,164,
  a 0.733% Grammar B regression;
- human-heavy weighted Grammar B saving: 8.302%;
- decoder comparison covered 40 human files and 1,870 nominal frames;
- Phase-1 total median decode time: 135.939 ms, worst p95 8.076 ms;
- direct Grammar B total median decode time: 175.112 ms, worst p95 13.173 ms;
- direct Grammar B decode-time delta: +28.817%, down from +212.186%;
- direct Grammar B peak sampled heap delta: 3,173,560 bytes, down from
  16,422,632 bytes in the prior parse-then-apply path;
- Phase-1 decoder surface: 7 opcodes, one function, 3,850 source bytes;
- direct Grammar B decoder surface: 12 opcodes, five conservatively counted
  functions, 7,459 source bytes.

Decision: Grammar B advances as the provisional combined-corpus byte winner and
the bounded single-pass JavaScript decoder becomes the benchmark path. Phase-1
remains the compatibility and simplicity baseline. The next mandatory gate is
Rust and WebAssembly golden-state and resource agreement before final command
and entropy selection.

### Generated raster plate motion

Agent-authored correction for generated PPM input in raster analysis and
proxy decoding. FFmpeg extends the decoded plate before applying the
manifest motion filter. Existing duration and cadence controls remain in
place. Local video and local still handling are unchanged.

Supplied local measurements for implementation commit
`f7860919965c0c2ef7eb8d7bc1ca8a9e39804bb7` used macOS 26.3.1 arm64,
Node 23.7.0 and FFmpeg 8.1.2 with Node native addons disabled.
Subsequent revisions changed only regression coverage and documentation.

- The tranche 2 raster benchmark processed all 14 lanes with 24 frames each.
  Packed and selected raw DEFLATE totals were 175,507 and 150,004 bytes.
  These totals compare encoding strategies within the corrected implementation.
- Canonical selection SHA-256
  `d04a926b5679976e2186f58374c2c84696809e9998a3c022e5ba46c5e7828f62`.
- A separate local motion check reported repeatable output and changed cells
  for all six generated lanes. Depth, monochrome and screen capture had
  23, 24 and 11 distinct frames respectively under both palettes.
- Regenerating the three plates reproduced their manifest hashes. All eight
  Hyper Real palette JSON definitions matched the tracked definitions, RGB
  hashes matched their recorded values, and candidate 2 RGB bytes matched
  the tracked file exactly.

These measurements cover one platform and FFmpeg build. Raw raster hashes
and timings may vary across builds.

### Encoder profile metadata

- [x] Add deterministic `V64-ENCODER-PROFILE-1` JSON carried in optional `META`.
- [x] Record Video 64 identity, `.v64`, canonical source alphabet size 64,
  selected glyph count 32/64, target mode, cadence, scene-cut policy,
  cadence-derived two-second group bound, and dictionary selection.
- [x] Preserve legacy compatibility: files without the record remain valid and
  report `encoderProfile: null`.
- [x] Reject malformed JSON, non-primary glyph counts, unknown targets,
  cadence disagreement, overlong group declarations, and multiple profile
  records during profile inspection.
- [x] Emit the profile from ordinary CLI encoding and expose it through
  `v64 inspect` and `v64 verify`.

The profile reports an encoder decision; it does not replace the canonical
64-glyph asset hash or change the core container feature mask.

### Subtitle side plane

- [x] SM1 proved exact arbitrary-mask readability but was rejected at
  54.412 kbit/s.
- [x] SM2 introduced connected-region selection plus full-plane, repeat-span,
  and sparse removal/upsert-delta syntax.
- [x] SM3 restored 60-column lecture text through temporal projection but was
  rejected at 62.327% focused-stream overhead.
- [x] SM4 persistent planes reduced the focused overhead to 9.163% while
  retaining exact 2/2 lecture transcription.
- [x] SM5 added deterministic changing-caption span boundaries and sparse-frame
  merging without changing decoder syntax.
- [x] Pass the complete eight-lane gate: exact transcription improved from base
  4/8 to SM4/SM5 8/8 at 7.082% total-stream overhead.
- [x] Publish the versioned subtitle-extension profile.
- [x] Register mandatory `SUBT` with feature bit `0x80` in the JavaScript proof
  container.
- [x] Enforce grid, palette, frame-count, duration, alignment, overlap,
  file-boundary, feature-presence, and canonical-sequence validation.
- [x] Publish a deterministic sparse-coverage fixture and checked container
  identities.

Full subtitle gate, workflow `30593087909`, code head
`25b108b8572dc940362394286a1f88b63f5a7a85`:

- 192 frames / 17 detected spans;
- 9,086 side-plane bytes;
- 128,304 selected base bytes;
- 137,390 total bytes;
- 7.082% overhead / 4.543 kbit/s;
- mean edge clarity and temporal stability 4.875/5.

`SUBT` container gate, workflow `30598259834`, checked code head
`c710c8b5e85399d5d1d35ed65ca6829755a0a7d3`:

- all 96 repository tests passed;
- fixture artifact `8780957363`;
- container: 528 bytes,
  `2535ea2368fe562dcc9ec46b6b6cdb216ad797a7f1b735753719101180b9935a`;
- two `SUBT` chunks / five subtitle frames / one sparse base-only frame;
- feature flags `0xB9`, including mandatory `SUBT` bit `0x80`;
- feature bits above `0x80` remain mandatory-unknown.

## Phase 2 — AM1 audio and finished container profile

### Deterministic source and silence

- [x] Add mono PCM16 WAV encode/decode.
- [x] Add a deterministic 48 kHz, 96,000-sample source fixture.
- [x] Freeze the fixture identity:
  `cb98b4184e0c5f69ab296b80c94b71b9896f5e44cff6e76dd0ec6d957f237c89`.
- [x] Add hysteretic silence entry at −48 dB, exit at −42 dB, 120 ms minimum,
  and 40 ms exit hangover.
- [x] Reject the fixture's 80 ms quiet pause as too short for `SILN`.
- [x] Convert qualifying silence to exact empty-payload `SILN` chunks.
- [x] Reject inexact sample/tick boundaries and overlapping silence spans.

### Standard Opus and `AURN`

- [x] Add mono 48 kHz libopus packetization at 4–16 kbit/s; current experiment
  uses 8 kbit/s constrained VBR, VOIP, and 20 ms packets.
- [x] Parse standard Opus packet durations from TOC bytes.
- [x] Extract deterministic packet streams independent of random Ogg serials.
- [x] Add bounded version-1 `AURN` payloads with pre-skip, end trim, kept
  samples, decoded samples, packet descriptors, and standard packet bytes.
- [x] Register `AURN` as a mandatory chunk with header feature bit `0x40`.
- [x] Require `AURN` and `SILN` to cover one continuous audio timeline from zero
  through the declared file duration.
- [x] Reject TOC-duration, trim/accounting, payload-length, duration, feature,
  alignment, gap, and incomplete-coverage failures.

### Playback, preprocessing, and synchronization

- [x] Reconstruct deterministic Ogg framing only as an FFmpeg/libopus transport.
- [x] Decode independent `AURN` runs to exact kept-sample PCM lengths.
- [x] Synthesize `SILN` spans as exact zero PCM.
- [x] Pass full-decode determinism and five repeated-seek comparisons, including
  windows crossing audio/silence boundaries.
- [x] Publish a verified two-second `.v64` playback fixture.
- [x] Implement deterministic AM1 preprocessing: stereo/mono ingest, mono 48 kHz
  output, 200 Hz high-pass, 4.5 kHz low-pass, 3:1 compressor, and −1 dBFS
  limiter.
- [x] Run a reproducible 4/8/12/16 kbit/s objective sweep and publish separate
  blind and concealed-key artifacts.
- [ ] Conduct blinded listening on legally reusable speech before freezing the
  default bitrate.

### V1 registry and forward compatibility

- [x] Publish `spec/v64-v1-registry.json` as the machine-readable JavaScript
  proof-profile registry.
- [x] Register all eight known feature bits and all eight known chunk types.
- [x] Require feature/chunk or feature/storage-flag presence agreement.
- [x] Require bits `0x01`, `0x08`, and `0x10` (`0x19`) in every V1 proof file.
- [x] Document and test unknown uppercase mandatory rejection and lowercase
  optional-extension skipping after bounded framing checks.
- [x] Generate an 18-scenario registry conformance matrix.
- [x] Expose registry-bound file verification through `verifyV1File` and
  `npm run verify:v1 -- INPUT.v64`.
- [ ] Reproduce the registry in Rust, WebAssembly, native-player, and VLC
  implementations before the final cross-implementation V1 freeze.

V1 registry gate, workflow `30600260674`, checked code head
`26f93df75912cc134496553d6a12a68fa7938a02`:

- all 109 repository tests passed;
- artifact `8781628600`;
- registry: 4,058 bytes,
  `7ea2c530b467c01f17bdea1021648388e008a6b6bc3fc2a3e91b06415f4585e9`;
- known feature mask `0xFF`;
- required feature mask `0x19`;
- eight feature declarations and eight known chunk declarations;
- 18/18 generated positive/negative scenarios matched expectation;
- ordinary file verification now returns both codec and registry evidence.

AM1 playback gate, workflow `30596274425`, code head
`c5f76b05789e64645c3d532f819dbfd107e33858`:

- V64 fixture: 1,732 bytes,
  `a61b40502b4fd4a079dcb4bef050c7c33b9a854a6126ad350d8800b2d454b469`;
- two `AURN` runs and two `SILN` spans;
- exact 96,000-sample accounting;
- decoded PCM: 192,000 bytes,
  `b7c875b16fb4673f806477679470b3d6fcde1c92df331a0ba4983c3c33da99a5`;
- all five seek windows match full-decode slices byte-for-byte.

AM1 preprocessing/bitrate workflow `30597112780`, code head
`626792677a4d1ade2c81340448082571ed55f26a`:

- deterministic stereo 44.1 kHz challenge source to canonical mono 48 kHz;
- checked high-pass, low-pass, compression, limiter, and canonical WAV framing;
- objective 4/8/12/16 kbit/s variants;
- blind artifact `8780557547` and separately concealed key `8780557677`;
- no bitrate frozen before genuine speech listening.

## Phase 3 — Rust and stable API

- [x] `crates/v64-core`
- [ ] `crates/v64-encoder`
- [x] `crates/v64-cli`
- [x] Stable C ABI
- [x] JavaScript/Rust golden-state and raster hash agreement
- [ ] Rust/JavaScript decoded PCM agreement before the audio profile is frozen
- [x] Fuzz targets and allocation-limit regression corpus

Coverage-guided fuzzing and deterministic allocation-regression gate, workflow
`30674870112`, checked implementation head
`5d3ec23a7bcc4fc3fc77abea3ba88a61bf4eba78`:

- all 131 JavaScript tests and every Rust target passed in debug and release;
- seven cargo-fuzz/libFuzzer targets compiled and completed 512 seeded smoke
  iterations each;
- 29 project-owned seeds reproduced byte-for-byte;
- exact gates cover maximum legal frame/raster state, declared container sizes,
  DEFLATE expansion, pathological commands, subtitle expansion, audio packet
  and timing declarations, repeated malformed recovery, and WebAssembly
  accessor boundaries;
- corpus manifest SHA-256
  `acf0e1f72811a687afb2da848cc53a6b28a8f8328b6093a8d2c3e777a1ed3df4`;
- allocation report SHA-256
  `76ea255cf40527359e34afc48d66930e72030dc47a0c6f4210c63c0d32ecc5ce`;
- expansion report SHA-256
  `564330c69c8e41c3072a660649fc1135bc14ea182c0f33b0277439556df25641`;
- artifact `8810093827`, ZIP SHA-256
  `c33b97798756d363a4b216a20fa9697af2c8de35246cf19c35a49349fc6edb99`.

Stable Rust API, CLI, and C ABI workflow `30677740575`, checked
implementation head `11cb07f609b7cc8b724ee2beaa43dbd106ab3a93`:

- all 131 JavaScript tests and every Rust workspace target passed in debug and
  optimized release modes;
- stable decoder API version 1 owns the validated file, borrows current state,
  reuses repeat state without cloning, and has transactional advancement;
- stable `v64` inspect, verify, and transactional state-stream commands;
- pointer-free C ABI version 1 uses only fixed-width scalars and caps live
  generation-checked sessions at 16;
- exact 1 GiB configured boundaries and just-outside rejection passed;
- strict C11/C++17 callers and the exact 22-symbol export manifest passed;
- JavaScript, Rust CLI, and C emitted identical 64,528-byte state streams,
  SHA-256
  `df3e6e261ee73e64524785775fee032d52bd81fc9215079751b67702d9dff3b9`;
- artifact `8811105113`, ZIP SHA-256
  `e9fdf29c7e204cbf1779882ea3820dfb171b6abfa839a772ea6223178ec82860`.

Native-player base-video workflow `30680126006`, final checked head
`0d5a1131b3ea67aeb6589d5c7f40cae852a37f6c`:

- all 131 JavaScript tests and every Rust workspace target passed in debug and
  optimized release modes;
- the Linux-first SDL2 player uses stable decoder API v1, a bounded integer
  clock, exact fixed rates, one live decoder state, and deterministic seeking;
- repeated seeks, pause, EOF, EOF recovery, default-on CRT behavior, live
  toggle wiring, and viewport phase stability passed;
- complete SUBT/AURN/SILN validation runs before playback and now rejects
  orphan `SILN` chunks;
- the SDL window loop completed three real presentations under Xvfb;
- report SHA-256
  `29f730b4fe3f9ecfefc58de7b32b209c78df37989df741606d286ed24fca58cf`;
- release binary SHA-256
  `ea4937a285fabeb297743d91e5ba78a035fb7f1019ebb0cb913be9273989bf88`;
- artifact `8811926753`, ZIP SHA-256
  `cbedec6dc3f538d1eaae6bec7cda8aaa15bb0f87240503ff2ead49aed1e1a162`.

## Phase 4 — products

- [ ] `apps/video64-drop`: Linux-first drag/drop batch encoder.
- [ ] Source/V64 decoded split preview.
- [ ] Representative-sample estimator, calibration history, per-file overrides,
  and six-stage progress reporting.
- [ ] Expose 32-glyph balanced as the primary preset and 64-glyph quality as the
  explicit additional option.
- [x] `apps/v64-player`: Linux-first native standalone base-video player.
- [x] Specify and test renderer-neutral CRT scanlines at strength 0.18, period 2,
  and phase 1.
- [x] Require CRT scanlines enabled by default, live-toggleable, persisted after
  user changes, viewport-anchored, and presentation-only.
- [x] Wire **View → CRT Scanlines**, the keyboard toggle, and persisted native
  preference.
- [ ] Composite validated `SUBT` planes in the native presentation path.
- [ ] Decode validated `AURN` packets and synthesize exact `SILN` audio in the
  native presentation path.
- [ ] Document and check Windows and macOS native-player packaging.
- [ ] WebAssembly decoder.

First playable prerelease `v0.1.0-alpha.1`:

- release:
  <https://github.com/ShaelRiley/v64/releases/tag/v0.1.0-alpha.1>;
- pull request `#7` merged as
  `9fac7d80e492fe1a414dce3e236a16042d0dd83f`;
- all ten permanent pull-request workflows passed at checked head
  `86640ff5fc4bba9c1e3d5e835e6eeb032a4a89a2`;
- corrected official `.v64`: 5,461,071 bytes, SHA-256
  `329215856e67d2193a3fea98767fdeba80b461ed63fc72a7eb461417740220f5`,
  persistent artifact `libfile_27dd47c389148191bee12175028b826d`;
- manifest: 2,510 bytes, SHA-256
  `6e02422bda1b903a003f2b78503fc0321fd64879f4e663653781d8e3f590be57`,
  persistent artifact `libfile_61f6334f50ec8191a7ef78b7dca30c1c`;
- Linux x86_64 player package: 332,316 bytes, SHA-256
  `8aac432069b8312662ff14a99f2ff0830a64caae87885a502e4b7475bac1214c`,
  persistent artifact `libfile_c6788d1a2f408191bbe25c24fbb253ca`;
- contained player binary SHA-256:
  `ea4937a285fabeb297743d91e5ba78a035fb7f1019ebb0cb913be9273989bf88`;
- native headless report SHA-256:
  `9aa4fb8d0b2d4b9fd9e3927c10decda3abd22a1d457f28efb0c9e0091e08c843`;
- release checksum file: 301 bytes, SHA-256
  `b786bf8d2a415d72d4a678c35fcf15fd7ec84a85270ef9aa187f488408e0057d`.

The owned/provided source is stored as 1920×1080 with 90° display rotation.
The corrected ingest derives the grid from displayed 1080×1920 geometry and
uses deterministic contain-and-center padding, producing 80×71 cells and a
640×1136 raster without stretching. The artifact uses 24 fps, 32 colors, the
primary 32-glyph `balanced` profile, 1,012 frames, and 22 independent groups
bounded to 48 frames / two seconds. Two complete encodes were byte-identical;
JavaScript verification, native bounded headless validation, and user-confirmed
SteamOS portrait playback passed.

This prerelease carries silent base video only. Native subtitle compositing,
AURN/SILN audio presentation, genuine blinded AM1 speech listening, and
Windows/macOS packaging remain open gates. Reproducible release evidence is
retained under `bench/results/first-playable-release/`.

## Phase 5 — VLC

- [ ] Pin a supported VLC release and install its development SDK.
- [ ] Build the `.v64` demux and glyph-video decoder modules.
- [ ] Route `AURN` packets through VLC's Opus decoder and synthesize exact
  `SILN` blocks.
- [ ] Decode and composite `SUBT` exact-mask planes over base glyph video.
- [ ] Expose persisted `v64-crt-scanlines`, enabled by default, using the shared
  playback profile.
- [ ] Test duration, pause, seek, rate, EOF, repeated seeks, scanline default,
  live toggle, persistence, and viewport-phase stability.
- [ ] Document Windows and macOS build routes.

## Open-source governance and outreach

- [x] License the repository under `MIT`.
- [x] Publish `CONTRIBUTING.md`, `GOVERNANCE.md`, `AGENTS.md`, `SECURITY.md`, and
  a pull-request evidence template.
- [x] State equal human and autonomous-agent participation and welcome AI-assisted/agent-authored work
  under the same technical and security gates.
- [x] Open public contributor invitation issue #4 covering Rust, WebAssembly,
  players, integrations, compression, accessibility, packaging, and forks.
- [ ] Announce mature contribution opportunities to appropriate open-source,
  multimedia, retrocomputing, creative-coding, accessibility, preservation,
  and AI-development communities as the relevant interfaces stabilize.

Third-party agent communities are announcement surfaces only. All code,
evidence, issue reports, and decisions return through public GitHub review; no
repository secrets, private vulnerability reports, release authority, or
maintainer identity is delegated to those platforms.

## Next concrete step

Complete native subtitle compositing and Opus/silence presentation against the
stable bounded decoder API. Preserve the renderer-neutral CRT scanline
contract, deterministic seeking, and the established product order before
beginning Video64 Drop.

Keep the AM1 bitrate key sealed until genuine blinded speech listening is
recorded. CRT scanlines remain mandatory and enabled by default for both the
native player and VLC plugin.
