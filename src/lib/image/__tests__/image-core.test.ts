import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateAspectHeight,
  calculateAspectWidth,
  computeContainRect,
  computeCoverRect,
  simplifyAspectRatio,
} from "../geometry.ts";
import {
  buildOutputFilename,
  formatBytes,
  formatSavings,
  validateImageFile,
  validateTargetDimensions,
} from "../validation.ts";
import { PLATFORM_PRESETS } from "../presets.ts";
import { crc32, createZipArchive } from "../zip.ts";

test("aspect ratio calculations preserve proportions accurately", () => {
  // 1920x1080 -> 960 width = 540 height
  assert.equal(calculateAspectHeight(960, 1920, 1080), 540);
  // Portrait 1080x1350 -> 540 width = 675 height
  assert.equal(calculateAspectHeight(540, 1080, 1350), 675);
  // Square 1000x1000 -> 500 height = 500 width
  assert.equal(calculateAspectWidth(500, 1000, 1000), 500);
  assert.equal(simplifyAspectRatio(1920, 1080), "16:9");
  assert.equal(simplifyAspectRatio(1080, 1350), "4:5");
  assert.equal(simplifyAspectRatio(1080, 1080), "1:1");
});

test("computeCoverRect never stretches and covers target completely", () => {
  // Landscape 1600x900 into square 1080x1080
  const center = computeCoverRect(1600, 900, 1080, 1080, { x: 50, y: 50 });
  assert.equal(Math.round(center.height), 1080);
  assert.equal(Math.round(center.width), 1920);
  assert.equal(Math.round(center.x), -420);
  assert.equal(Math.round(center.y), 0);

  // Left-aligned subject
  const left = computeCoverRect(1600, 900, 1080, 1080, { x: 0, y: 50 });
  assert.equal(left.x, 0);

  // Right-aligned subject
  const right = computeCoverRect(1600, 900, 1080, 1080, { x: 100, y: 50 });
  assert.equal(Math.round(right.x), -840);
});

test("computeContainRect never stretches and fits inside target", () => {
  // Portrait 1000x2000 into landscape 1280x720
  const rect = computeContainRect(1000, 2000, 1280, 720, { x: 50, y: 50 });
  assert.equal(Math.round(rect.height), 720);
  assert.equal(Math.round(rect.width), 360);
  assert.equal(Math.round(rect.x), 460);
  assert.equal(Math.round(rect.y), 0);
  // Preserves source aspect ratio 1:2
  assert.equal(Number((rect.width / rect.height).toFixed(4)), 0.5);
});

test("all 12 required platform presets exist with exact dimensions", () => {
  const expected: Array<[string, number, number]> = [
    ["instagram-square", 1080, 1080],
    ["instagram-portrait", 1080, 1350],
    ["instagram-story", 1080, 1920],
    ["instagram-landscape", 1080, 566],
    ["youtube-thumbnail", 1280, 720],
    ["youtube-banner", 2560, 1440],
    ["facebook-cover", 820, 312],
    ["facebook-post", 1200, 630],
    ["linkedin-post", 1200, 627],
    ["linkedin-cover", 1584, 396],
    ["whatsapp-status", 1080, 1920],
  ];

  for (const [id, w, h] of expected) {
    const preset = PLATFORM_PRESETS.find((p) => p.id === id);
    assert.ok(preset, `Missing preset ${id}`);
    assert.equal(preset.width, w);
    assert.equal(preset.height, h);
  }
  assert.ok(PLATFORM_PRESETS.some((p) => p.id === "custom"));
});

test("file and dimension validation rejects invalid inputs cleanly", () => {
  const validPng = new File([new Uint8Array([1, 2, 3])], "photo.png", {
    type: "image/png",
  });
  assert.equal(validateImageFile(validPng).valid, true);

  const emptyFile = new File([], "empty.jpg", { type: "image/jpeg" });
  assert.equal(validateImageFile(emptyFile).valid, false);

  const badType = new File([new Uint8Array([1, 2])], "doc.pdf", {
    type: "application/pdf",
  });
  assert.equal(validateImageFile(badType).valid, false);

  assert.equal(validateTargetDimensions(1080, 1080).valid, true);
  assert.equal(validateTargetDimensions(0, 1080).valid, false);
  assert.equal(validateTargetDimensions(12000, 12000).valid, false);
});

test("formatting and filename builders produce valid outputs", () => {
  assert.equal(formatBytes(512), "512 B");
  assert.equal(formatBytes(2048), "2.0 KB");
  assert.equal(formatSavings(1000, 600).percentText, "40% smaller");
  assert.equal(
    buildOutputFilename("My Photo (1).png", 1080, 1350, "image/webp"),
    "My-Photo-1-1080x1350.webp"
  );
});

test("ZIP archive generator writes valid PK headers and CRC32", async () => {
  const payload1 = new TextEncoder().encode("hello pixelease");
  const payload2 = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

  assert.equal(crc32(new TextEncoder().encode("123456789")), 0xcbf43926);

  const zipBlob = createZipArchive([
    { filename: "photo.jpg", data: payload1 },
    { filename: "photo.jpg", data: payload2 },
  ]);

  assert.equal(zipBlob.type, "application/zip");
  const buf = new Uint8Array(await zipBlob.arrayBuffer());
  // Local file header PK\x03\x04
  assert.equal(buf[0], 0x50);
  assert.equal(buf[1], 0x4b);
  assert.equal(buf[2], 0x03);
  assert.equal(buf[3], 0x04);
  // End of central directory PK\x05\x06 at end - 22
  const eocdOffset = buf.length - 22;
  assert.equal(buf[eocdOffset], 0x50);
  assert.equal(buf[eocdOffset + 1], 0x4b);
  assert.equal(buf[eocdOffset + 2], 0x05);
  assert.equal(buf[eocdOffset + 3], 0x06);
  // Entry count = 2
  assert.equal(buf[eocdOffset + 8], 2);
});
