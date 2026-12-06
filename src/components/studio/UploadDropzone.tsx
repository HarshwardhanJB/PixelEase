"use client";

import { useRef, useState } from "react";
import { UploadCloud } from "lucide-react";

interface UploadDropzoneProps {
  onFilesSelected: (files: FileList | File[]) => void;
  isLoading?: boolean;
  compact?: boolean;
  multiple?: boolean;
  label?: string;
}

export function UploadDropzone({
  onFilesSelected,
  isLoading = false,
  compact = false,
  multiple = true,
  label = "Drop images here, or click to browse",
}: UploadDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    onFilesSelected(fileList);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  if (compact) {
    return (
      <div className="inline-flex">
        <input
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
          multiple={multiple}
          onChange={(e) => handleFiles(e.target.files)}
          className="sr-only"
          aria-label="Add or replace images"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E8D6C1] bg-[#FFF9F1] px-3 py-1.5 text-xs font-medium text-[#382313] transition-colors hover:border-[#D6BEA2] hover:bg-[#F5E7D4] disabled:opacity-50"
        >
          <UploadCloud className="h-3.5 w-3.5 text-[#72563F]" />
          <span>{label}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isDragging) setIsDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        handleFiles(e.dataTransfer.files);
      }}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label="Upload image files"
      className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-14 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D96A22] focus-visible:ring-offset-2 sm:py-16 ${
        isDragging
          ? "border-[#D96A22] bg-[#FDEBD9]/70"
          : "border-[#D6BEA2] bg-[#FFF9F1] hover:border-[#D96A22]/65 hover:bg-[#FFF5E8]"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        multiple={multiple}
        onChange={(e) => handleFiles(e.target.files)}
        className="sr-only"
      />

      <div
        className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${
          isDragging
            ? "border-[#D96A22]/40 bg-[#FDEBD9] text-[#D96A22]"
            : "border-[#E8D6C1] bg-[#FFF5E8] text-[#72563F] group-hover:border-[#D96A22]/40 group-hover:bg-[#FDEBD9] group-hover:text-[#D96A22]"
        }`}
      >
        <UploadCloud className="h-6 w-6" />
      </div>

      <p className="font-serif text-xl font-semibold text-[#382313]">{label}</p>
      <p className="mt-1.5 max-w-md text-sm text-[#72563F]">
        Supports JPG, JPEG, PNG, and WebP up to 50 MB per image. Select multiple
        files for batch processing.
      </p>

      <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#D96A22] px-5 py-2.5 text-sm font-medium text-[#FFF9F1] shadow-[0_4px_14px_-4px_rgba(217,106,34,0.4)] transition-colors group-hover:bg-[#C25A18]">
        <span>{isLoading ? "Loading images..." : "Choose Images"}</span>
      </div>

      <p className="mt-4 text-xs text-[#72563F]">
        100% browser-based processing — your images stay on your device.
      </p>
    </div>
  );
}
