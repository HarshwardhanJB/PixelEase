import { computeContainRect, computeCoverRect } from "./geometry";
import type {
  LoadedImageFile,
  ProcessedImageResult,
  ResizeOptions,
} from "./types";
import {
  buildOutputFilename,
  validateImageFile,
  validateTargetDimensions,
} from "./validation";

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = async () => {
      try {
        if (typeof img.decode === "function") {
          await img.decode().catch(() => {
            // Some browsers reject decode() even after onload succeeds for valid images
          });
        }
        resolve(img);
      } catch (err) {
        reject(err);
      }
    };
    img.onerror = () => {
      reject(new Error("Could not decode image. The file may be corrupted."));
    };
    img.src = src;
  });
}

function detectTransparency(img: HTMLImageElement): boolean {
  const sampleSize = 48;
  const canvas = document.createElement("canvas");
  canvas.width = sampleSize;
  canvas.height = sampleSize;
  try {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return false;
    ctx.drawImage(img, 0, 0, sampleSize, sampleSize);
    const { data } = ctx.getImageData(0, 0, sampleSize, sampleSize);
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] < 252) return true;
    }
    return false;
  } catch {
    return false;
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

export async function loadImageFile(file: File): Promise<LoadedImageFile> {
  const validation = validateImageFile(file);
  if (!validation.valid) {
    throw new Error(validation.error || "Invalid image file.");
  }

  const previewUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(previewUrl);
    const width = img.naturalWidth;
    const height = img.naturalHeight;

    if (!width || !height) {
      throw new Error(`"${file.name}" has invalid image dimensions (0 x 0).`);
    }

    const mayHaveAlpha =
      file.type === "image/png" ||
      file.type === "image/webp" ||
      file.name.toLowerCase().endsWith(".png") ||
      file.name.toLowerCase().endsWith(".webp");

    const hasTransparency = mayHaveAlpha ? detectTransparency(img) : false;

    return {
      id: `${file.name}-${file.size}-${file.lastModified}-${Math.random()
        .toString(36)
        .slice(2, 8)}`,
      file,
      name: file.name,
      type: file.type || "image/jpeg",
      size: file.size,
      width,
      height,
      previewUrl,
      hasTransparency,
    };
  } catch (err) {
    URL.revokeObjectURL(previewUrl);
    throw err instanceof Error
      ? err
      : new Error(`Failed to load "${file.name}".`);
  }
}

/**
 * High-quality stepped downscaling to prevent aliasing when shrinking > 2x.
 * Caller must release returned canvas if it is not the original HTMLImageElement.
 */
function createSteppedSource(
  img: HTMLImageElement,
  targetDrawWidth: number,
  targetDrawHeight: number
): { source: HTMLImageElement | HTMLCanvasElement; tempCanvas?: HTMLCanvasElement } {
  let curW = img.naturalWidth;
  let curH = img.naturalHeight;

  if (targetDrawWidth >= curW * 0.5 && targetDrawHeight >= curH * 0.5) {
    return { source: img };
  }

  let currentSource: HTMLImageElement | HTMLCanvasElement = img;
  let prevTemp: HTMLCanvasElement | undefined;

  while (curW * 0.5 > targetDrawWidth && curH * 0.5 > targetDrawHeight) {
    const nextW = Math.max(1, Math.round(curW * 0.5));
    const nextH = Math.max(1, Math.round(curH * 0.5));
    const stepCanvas = document.createElement("canvas");
    stepCanvas.width = nextW;
    stepCanvas.height = nextH;
    const stepCtx = stepCanvas.getContext("2d");
    if (!stepCtx) break;

    stepCtx.imageSmoothingEnabled = true;
    stepCtx.imageSmoothingQuality = "high";
    stepCtx.drawImage(currentSource, 0, 0, nextW, nextH);

    if (prevTemp) {
      prevTemp.width = 0;
      prevTemp.height = 0;
    }

    currentSource = stepCanvas;
    prevTemp = stepCanvas;
    curW = nextW;
    curH = nextH;
  }

  return { source: currentSource, tempCanvas: prevTemp };
}

interface EdgePalette {
  top: string;
  bottom: string;
  left: string;
  right: string;
}

function sampleEdgePalette(img: HTMLImageElement): EdgePalette {
  const size = 24;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  try {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) {
      return {
        top: "#F1F5F9",
        bottom: "#E2E8F0",
        left: "#F1F5F9",
        right: "#E2E8F0",
      };
    }
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;

    const avgRegion = (
      xStart: number,
      xEnd: number,
      yStart: number,
      yEnd: number
    ): string => {
      let r = 0;
      let g = 0;
      let b = 0;
      let count = 0;
      for (let y = yStart; y < yEnd; y++) {
        for (let x = xStart; x < xEnd; x++) {
          const idx = (y * size + x) * 4;
          const a = data[idx + 3] / 255;
          // Blend over white for semi-transparent edge pixels
          r += data[idx] * a + 255 * (1 - a);
          g += data[idx + 1] * a + 255 * (1 - a);
          b += data[idx + 2] * a + 255 * (1 - a);
          count++;
        }
      }
      if (!count) return "#F1F5F9";
      return `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(
        b / count
      )})`;
    };

    return {
      top: avgRegion(0, size, 0, 3),
      bottom: avgRegion(0, size, size - 3, size),
      left: avgRegion(0, 3, 0, size),
      right: avgRegion(size - 3, size, 0, size),
    };
  } finally {
    canvas.width = 0;
    canvas.height = 0;
  }
}

function drawBlurredBackground(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  targetW: number,
  targetH: number,
  blurRadius: number
) {
  const cover = computeCoverRect(
    img.naturalWidth,
    img.naturalHeight,
    targetW,
    targetH,
    { x: 50, y: 50 }
  );

  // Oversize slightly so blur edges do not pull transparent borders into canvas
  const pad = Math.max(24, blurRadius * 2);
  const scaleFactor = Math.max(
    (cover.width + pad * 2) / cover.width,
    (cover.height + pad * 2) / cover.height
  );
  const drawW = cover.width * scaleFactor;
  const drawH = cover.height * scaleFactor;
  const drawX = (targetW - drawW) / 2;
  const drawY = (targetH - drawH) / 2;

  const supportsFilter = typeof ctx.filter === "string";

  if (supportsFilter) {
    ctx.save();
    ctx.filter = `blur(${blurRadius}px)`;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, drawX, drawY, drawW, drawH);
    ctx.restore();
  } else {
    // Downscale-upscale blur fallback for browsers without CanvasRenderingContext2D.filter
    const blurDivisor = Math.max(8, Math.round(blurRadius * 0.75));
    const smallW = Math.max(16, Math.round(targetW / blurDivisor));
    const smallH = Math.max(16, Math.round(targetH / blurDivisor));
    const off = document.createElement("canvas");
    off.width = smallW;
    off.height = smallH;
    const offCtx = off.getContext("2d");
    if (offCtx) {
      offCtx.imageSmoothingEnabled = true;
      offCtx.imageSmoothingQuality = "medium";
      offCtx.drawImage(
        img,
        drawX / blurDivisor,
        drawY / blurDivisor,
        drawW / blurDivisor,
        drawH / blurDivisor
      );
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(off, -pad / 2, -pad / 2, targetW + pad, targetH + pad);
      ctx.restore();
    }
    off.width = 0;
    off.height = 0;
  }

  // Subtle neutral scrim so sharp foreground pops cleanly
  ctx.save();
  ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
  ctx.fillRect(0, 0, targetW, targetH);
  ctx.restore();
}

function drawMirroredBackground(
  ctx: CanvasRenderingContext2D,
  source: HTMLImageElement | HTMLCanvasElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  targetW: number,
  targetH: number
) {
  if (dw <= 0 || dh <= 0) return;

  const minCol = Math.floor(-dx / dw);
  const maxCol = Math.ceil((targetW - dx) / dw) - 1;
  const minRow = Math.floor(-dy / dh);
  const maxRow = Math.ceil((targetH - dy) / dh) - 1;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  for (let row = minRow; row <= maxRow; row++) {
    for (let col = minCol; col <= maxCol; col++) {
      if (row === 0 && col === 0) continue;

      const flipX = Math.abs(col) % 2 === 1;
      const flipY = Math.abs(row) % 2 === 1;

      const tileX = dx + col * dw;
      const tileY = dy + row * dh;

      ctx.save();
      ctx.translate(
        flipX ? tileX + dw : tileX,
        flipY ? tileY + dh : tileY
      );
      ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
      ctx.drawImage(source, 0, 0, dw, dh);
      ctx.restore();
    }
  }

  ctx.restore();
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  format: ResizeOptions["format"],
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const normalizedQuality =
      format === "image/png" ? undefined : Math.min(1, Math.max(0.05, quality));

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(
            new Error(
              "Image encoding failed in this browser. Try smaller dimensions or another format."
            )
          );
          return;
        }
        resolve(blob);
      },
      format,
      normalizedQuality
    );
  });
}

export async function processImage(
  source: LoadedImageFile,
  options: ResizeOptions,
  filenameSuffix?: string
): Promise<ProcessedImageResult> {
  const start = performance.now();
  const targetW = Math.round(options.width);
  const targetH = Math.round(options.height);

  const dimValidation = validateTargetDimensions(targetW, targetH);
  if (!dimValidation.valid) {
    throw new Error(dimValidation.error || "Invalid target dimensions.");
  }

  const img = await loadImageElement(source.previewUrl);
  const canvas = document.createElement("canvas");
  canvas.width = targetW;
  canvas.height = targetH;

  let steppedTemp: HTMLCanvasElement | undefined;

  try {
    const ctx = canvas.getContext("2d", {
      alpha: options.format !== "image/jpeg",
    });
    if (!ctx) {
      throw new Error(
        "Unable to initialize Canvas 2D context. Try reducing image dimensions."
      );
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const isJpeg = options.format === "image/jpeg";
    const bgHex = options.backgroundColor || "#FFFFFF";

    // JPEG has no alpha channel: ensure deterministic background before compositing
    if (isJpeg) {
      ctx.fillStyle = bgHex;
      ctx.fillRect(0, 0, targetW, targetH);
    }

    if (options.fittingMode === "crop") {
      const cover = computeCoverRect(
        img.naturalWidth,
        img.naturalHeight,
        targetW,
        targetH,
        options.position
      );
      const stepped = createSteppedSource(img, cover.width, cover.height);
      steppedTemp = stepped.tempCanvas;
      ctx.drawImage(
        stepped.source,
        cover.x,
        cover.y,
        cover.width,
        cover.height
      );
    } else {
      const contain = computeContainRect(
        img.naturalWidth,
        img.naturalHeight,
        targetW,
        targetH,
        options.position
      );
      const stepped = createSteppedSource(img, contain.width, contain.height);
      steppedTemp = stepped.tempCanvas;

      if (options.fittingMode === "fit") {
        if (!isJpeg && !options.transparentFit) {
          ctx.fillStyle = bgHex;
          ctx.fillRect(0, 0, targetW, targetH);
        }
      } else if (options.fittingMode === "solid") {
        ctx.fillStyle = bgHex;
        ctx.fillRect(0, 0, targetW, targetH);
      } else if (options.fittingMode === "fill") {
        const palette = sampleEdgePalette(img);
        const vertGrad = ctx.createLinearGradient(0, 0, 0, targetH);
        vertGrad.addColorStop(0, palette.top);
        vertGrad.addColorStop(1, palette.bottom);
        ctx.fillStyle = vertGrad;
        ctx.fillRect(0, 0, targetW, targetH);

        const horizGrad = ctx.createLinearGradient(0, 0, targetW, 0);
        horizGrad.addColorStop(0, palette.left);
        horizGrad.addColorStop(0.5, "rgba(255,255,255,0)");
        horizGrad.addColorStop(1, palette.right);
        ctx.save();
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = horizGrad;
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.restore();
      } else if (options.fittingMode === "blur") {
        drawBlurredBackground(ctx, img, targetW, targetH, options.blurRadius);
        if (contain.width < targetW - 2 || contain.height < targetH - 2) {
          ctx.save();
          ctx.shadowColor = "rgba(15, 23, 42, 0.28)";
          ctx.shadowBlur = Math.max(12, Math.round(Math.min(targetW, targetH) * 0.025));
          ctx.shadowOffsetY = 4;
          ctx.fillStyle = "rgba(0,0,0,0.01)";
          ctx.fillRect(contain.x, contain.y, contain.width, contain.height);
          ctx.restore();
        }
      } else if (options.fittingMode === "mirror") {
        drawMirroredBackground(
          ctx,
          stepped.source,
          contain.x,
          contain.y,
          contain.width,
          contain.height,
          targetW,
          targetH
        );
      }

      ctx.drawImage(
        stepped.source,
        contain.x,
        contain.y,
        contain.width,
        contain.height
      );
    }

    const blob = await canvasToBlob(canvas, options.format, options.quality);
    const url = URL.createObjectURL(blob);
    const filename = buildOutputFilename(
      source.name,
      targetW,
      targetH,
      options.format,
      filenameSuffix
    );

    return {
      blob,
      url,
      width: targetW,
      height: targetH,
      size: blob.size,
      format: options.format,
      filename,
      durationMs: Math.max(1, Math.round(performance.now() - start)),
    };
  } finally {
    if (steppedTemp) {
      steppedTemp.width = 0;
      steppedTemp.height = 0;
    }
    canvas.width = 0;
    canvas.height = 0;
  }
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}
