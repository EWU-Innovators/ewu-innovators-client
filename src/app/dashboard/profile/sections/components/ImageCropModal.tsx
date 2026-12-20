"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { Check, X, ZoomIn } from "lucide-react";

interface ImageCropModalProps {
  file: File;
  aspect?: number;
  circular?: boolean;
  onConfirm: (croppedFile: File) => void;
  onCancel: () => void;
}

export function ImageCropModal({
  file,
  aspect = 1,
  circular = true,
  onConfirm,
  onCancel,
}: ImageCropModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const dragRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });

  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  const previewWidth = aspect >= 2 ? 480 : 300;
  const previewHeight = Math.round(previewWidth / aspect);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      imgRef.current = img;
      setReady(true);
    };
    img.src = url;

    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  useEffect(() => {
    if (!ready) return;
    const canvas = canvasRef.current;
    const img = imgRef.current;
    if (!canvas || !img) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, previewWidth, previewHeight);

    const baseScale = Math.max(
      previewWidth / img.width,
      previewHeight / img.height,
    );
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;

    const maxX = Math.max(0, (drawW - previewWidth) / 2);
    const maxY = Math.max(0, (drawH - previewHeight) / 2);
    const clampedX = Math.min(maxX, Math.max(-maxX, offset.x));
    const clampedY = Math.min(maxY, Math.max(-maxY, offset.y));

    const dx = (previewWidth - drawW) / 2 + clampedX;
    const dy = (previewHeight - drawH) / 2 + clampedY;

    ctx.drawImage(img, dx, dy, drawW, drawH);
  }, [ready, zoom, offset, previewWidth, previewHeight]);

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    dragRef.current.x = event.clientX;
    dragRef.current.y = event.clientY;
    setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
  };

  const handlePointerUp = (event: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.active = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleConfirm = () => {
    const img = imgRef.current;
    if (!img) return;

    const outW = aspect >= 2 ? 1584 : 512;
    const outH = Math.round(outW / aspect);
    const outCanvas = document.createElement("canvas");
    outCanvas.width = outW;
    outCanvas.height = outH;
    const ctx = outCanvas.getContext("2d");
    if (!ctx) return;

    const baseScale = Math.max(
      previewWidth / img.width,
      previewHeight / img.height,
    );
    const scale = baseScale * zoom;
    const drawW = img.width * scale;
    const drawH = img.height * scale;

    const maxX = Math.max(0, (drawW - previewWidth) / 2);
    const maxY = Math.max(0, (drawH - previewHeight) / 2);
    const clampedX = Math.min(maxX, Math.max(-maxX, offset.x));
    const clampedY = Math.min(maxY, Math.max(-maxY, offset.y));

    const ratio = outW / previewWidth;
    const dx = ((previewWidth - drawW) / 2 + clampedX) * ratio;
    const dy = ((previewHeight - drawH) / 2 + clampedY) * ratio;

    ctx.drawImage(img, dx, dy, drawW * ratio, drawH * ratio);

    outCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        const croppedFile = new File([blob], "cropped-avatar.webp", {
          type: "image/webp",
        });
        onConfirm(croppedFile);
      },
      "image/webp",
      0.92,
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Crop image"
      className="fixed inset-0 z-110 grid place-items-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-white/12 bg-[#06101a] p-6 shadow-[0_30px_90px_-30px_rgba(var(--cy-rgb),0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-d text-lg font-bold text-tx">Crop Photo</h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cancel crop"
            className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-mut hover:border-cl hover:text-tx cursor-pointer"
          >
            <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="flex justify-center">
          <div
            className={
              circular
                ? "relative overflow-hidden rounded-full border-2 border-cy/60"
                : "relative overflow-hidden rounded-2xl border-2 border-cy/60"
            }
          >
            <canvas
              ref={canvasRef}
              width={previewWidth}
              height={previewHeight}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="block cursor-grab active:cursor-grabbing touch-none"
            />
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <ZoomIn size={16} className="shrink-0 text-cy" aria-hidden="true" />
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            aria-label="Zoom"
            className="w-full accent-cy cursor-pointer"
          />
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-white/12 px-4 py-2 font-mo text-xs text-mut transition-colors hover:text-tx cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="inline-flex items-center gap-1.5 rounded-full bg-cy px-5 py-2 font-d text-xs font-semibold text-white transition-opacity hover:opacity-90 cursor-pointer"
          >
            <Check size={14} aria-hidden="true" />
            <span>Crop &amp; Upload</span>
          </button>
        </div>
      </div>
    </div>
  );
}
