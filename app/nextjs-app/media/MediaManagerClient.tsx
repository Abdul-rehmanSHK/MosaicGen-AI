"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import {
  UploadCloud,
  FileImage,
  Copy,
  Check,
  Trash2,
  ExternalLink,
  Sparkles,
  Zap,
  HardDrive,
  Search,
  Loader2,
  X,
} from "lucide-react";

interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  mimeType: string;
  size: number;
  originalSize: number;
  width: number | null;
  height: number | null;
  createdAt: string | Date;
}

interface MediaStats {
  totalCount: number;
  totalOriginalBytes: number;
  totalOptimizedBytes: number;
  bytesSaved: number;
  savingsPercent: number;
}

function formatBytes(bytes: number, decimals = 1) {
  if (!bytes || bytes === 0) return "0 B";
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}

export function MediaManagerClient({
  initialMedia,
  initialStats,
}: {
  initialMedia: MediaItem[];
  initialStats: MediaStats;
}) {
  const [mediaList, setMediaList] = useState<MediaItem[]>(initialMedia);
  const [stats, setStats] = useState<MediaStats>(initialStats);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewMedia, setPreviewMedia] = useState<MediaItem | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  // Bulk Selection State
  const [selectedMediaIds, setSelectedMediaIds] = useState<string[]>([]);
  const [isBulkDeletingMedia, setIsBulkDeletingMedia] = useState(false);

  const toggleSelectMedia = (id: string) => {
    setSelectedMediaIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAllMedia = (items: MediaItem[]) => {
    const itemIds = items.map((m) => m.id);
    const allSelected = itemIds.length > 0 && itemIds.every((id) => selectedMediaIds.includes(id));
    if (allSelected) {
      setSelectedMediaIds((prev) => prev.filter((id) => !itemIds.includes(id)));
    } else {
      setSelectedMediaIds((prev) => Array.from(new Set([...prev, ...itemIds])));
    }
  };

  const handleBulkDeleteMedia = async () => {
    if (selectedMediaIds.length === 0) return;
    if (
      !confirm(
        `Are you sure you want to permanently delete ${selectedMediaIds.length} media files from disk and database? This cannot be undone.`
      )
    ) {
      return;
    }

    setIsBulkDeletingMedia(true);
    try {
      const res = await fetch("/api/nextjs-app/media", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedMediaIds }),
      });
      if (!res.ok) throw new Error("Bulk deletion failed");

      const deletedItems = mediaList.filter((m) => selectedMediaIds.includes(m.id));
      setMediaList((prev) => prev.filter((m) => !selectedMediaIds.includes(m.id)));

      // Update stats
      let origRemoved = 0;
      let optRemoved = 0;
      deletedItems.forEach((d) => {
        origRemoved += d.originalSize || d.size;
        optRemoved += d.size;
      });

      setStats((prev) => {
        const newOrig = Math.max(0, prev.totalOriginalBytes - origRemoved);
        const newOpt = Math.max(0, prev.totalOptimizedBytes - optRemoved);
        const saved = Math.max(0, newOrig - newOpt);
        return {
          totalCount: Math.max(0, prev.totalCount - deletedItems.length),
          totalOriginalBytes: newOrig,
          totalOptimizedBytes: newOpt,
          bytesSaved: saved,
          savingsPercent: newOrig > 0 ? Math.round((saved / newOrig) * 100) : 0,
        };
      });

      setSelectedMediaIds([]);
    } catch (err: any) {
      alert("Error deleting media assets: " + err.message);
    } finally {
      setIsBulkDeletingMedia(false);
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopyUrl = (item: MediaItem) => {
    // Copy full absolute URL or relative URL
    const fullUrl = window.location.origin + item.url;
    navigator.clipboard.writeText(fullUrl);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleFileUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setIsUploading(true);
    setErrorMessage(null);
    const validFiles = Array.from(files).filter((file) => file.type.startsWith("image/"));

    if (validFiles.length === 0) {
      setErrorMessage("Please select valid image files (JPG, PNG, WEBP, etc.)");
      setIsUploading(false);
      return;
    }

    try {
      const newlyUploaded: MediaItem[] = [];
      let totalOrig = 0;
      let totalOpt = 0;

      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];
        setUploadProgress(`Compressing & converting (${i + 1}/${validFiles.length}): ${file.name}...`);

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/nextjs-app/media", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || `Failed to upload ${file.name}`);
        }

        newlyUploaded.push(data.media);
        totalOrig += data.media.originalSize || file.size;
        totalOpt += data.media.size;
      }

      setMediaList((prev) => [...newlyUploaded, ...prev]);

      // Update stats
      setStats((prev) => {
        const newTotalCount = prev.totalCount + newlyUploaded.length;
        const newOrig = prev.totalOriginalBytes + totalOrig;
        const newOpt = prev.totalOptimizedBytes + totalOpt;
        const saved = Math.max(0, newOrig - newOpt);
        return {
          totalCount: newTotalCount,
          totalOriginalBytes: newOrig,
          totalOptimizedBytes: newOpt,
          bytesSaved: saved,
          savingsPercent: newOrig > 0 ? Math.round((saved / newOrig) * 100) : 0,
        };
      });

      setUploadProgress("");
    } catch (err: any) {
      setErrorMessage(err.message || "An error occurred during upload.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this media asset permanently?")) return;

    try {
      const res = await fetch(`/api/nextjs-app/media?id=${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      const deletedItem = mediaList.find((m) => m.id === id);
      setMediaList((prev) => prev.filter((m) => m.id !== id));

      if (deletedItem) {
        setStats((prev) => {
          const newOrig = Math.max(0, prev.totalOriginalBytes - (deletedItem.originalSize || deletedItem.size));
          const newOpt = Math.max(0, prev.totalOptimizedBytes - deletedItem.size);
          const saved = Math.max(0, newOrig - newOpt);
          return {
            totalCount: Math.max(0, prev.totalCount - 1),
            totalOriginalBytes: newOrig,
            totalOptimizedBytes: newOpt,
            bytesSaved: saved,
            savingsPercent: newOrig > 0 ? Math.round((saved / newOrig) * 100) : 0,
          };
        });
      }
    } catch (err: any) {
      alert("Error deleting media item.");
    }
  };

  const filteredMedia = mediaList.filter(
    (m) =>
      m.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.originalName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6">
      {/* Stats Header Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-700 shrink-0">
            <FileImage className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono font-semibold block">
              Media Assets
            </span>
            <p className="text-2xl font-bold font-serif text-stone-900 leading-tight mt-0.5">
              {stats.totalCount}
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono font-semibold block">
              Storage Saved
            </span>
            <p className="text-2xl font-bold font-serif text-emerald-700 leading-tight mt-0.5">
              {formatBytes(stats.bytesSaved)} <span className="text-sm font-sans font-semibold">({stats.savingsPercent}%)</span>
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
            <HardDrive className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono font-semibold block">
              Optimized Size
            </span>
            <p className="text-2xl font-bold font-serif text-stone-900 leading-tight mt-0.5">
              {formatBytes(stats.totalOptimizedBytes)}
            </p>
          </div>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-stone-200 shadow-xs flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-stone-500 uppercase tracking-widest font-mono font-semibold block">
              Standard Format
            </span>
            <p className="text-xl font-bold font-serif text-amber-800 leading-tight mt-0.5">
              WebP Lossless/82
            </p>
          </div>
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragOver(false);
          handleFileUpload(e.dataTransfer.files);
        }}
        onClick={() => {
          if (!isUploading) fileInputRef.current?.click();
        }}
        className={`relative p-8 sm:p-10 rounded-3xl border-2 border-dashed transition-all text-center flex flex-col items-center justify-center gap-3.5 cursor-pointer shadow-xs ${
          isDragOver
            ? "border-amber-500 bg-amber-50/70 scale-[1.003]"
            : "border-stone-300 bg-white hover:border-stone-500 hover:bg-stone-50/70"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFileUpload(e.target.files)}
        />

        <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shadow-2xs">
          {isUploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <UploadCloud className="w-6 h-6" />}
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-serif font-bold text-stone-900">
            {isUploading ? "Optimizing & Uploading..." : "Upload New Studio Images"}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 max-w-lg">
            {isUploading
              ? uploadProgress
              : "Drag and drop PNG, JPG, or WEBP images here, or click to browse files from your device"}
          </p>
        </div>

        {!isUploading && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
            className="mt-1 px-6 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-serif font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" /> Browse Device Files
          </button>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-[11px] text-stone-500 font-mono mt-1">
          <span className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-600">
            Auto WebP conversion
          </span>
          <span className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-600">
            Smart compression (quality 82)
          </span>
          <span className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-600">
            Max display width 2560px
          </span>
        </div>

        {errorMessage && (
          <div className="mt-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {errorMessage}
          </div>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="p-3.5 rounded-2xl bg-white border border-stone-200 shadow-2xs flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search media files by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-stone-50 border border-stone-200 text-stone-900 placeholder-stone-400 text-xs focus:outline-none focus:border-stone-800 focus:bg-white"
          />
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <button
            type="button"
            disabled={filteredMedia.length === 0}
            onClick={() => handleSelectAllMedia(filteredMedia)}
            className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900 text-xs font-semibold border border-stone-200 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {filteredMedia.length > 0 && filteredMedia.every((m) => selectedMediaIds.includes(m.id))
              ? "Deselect All"
              : "Select All"}
          </button>
          <span className="text-xs font-mono text-stone-500">
            Showing <strong className="text-stone-900">{filteredMedia.length}</strong> of{" "}
            <strong className="text-stone-900">{mediaList.length}</strong> files
          </span>
        </div>
      </div>

      {/* Bulk Action Toolbar */}
      {selectedMediaIds.length > 0 && (
        <div className="p-3.5 px-5 rounded-2xl bg-stone-900 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-fadeIn">
          <div className="flex items-center gap-3">
            <span className="w-6 h-6 rounded-full bg-white text-stone-900 font-mono font-bold text-xs flex items-center justify-center">
              {selectedMediaIds.length}
            </span>
            <span className="text-xs font-semibold text-white">
              {selectedMediaIds.length} {selectedMediaIds.length === 1 ? "image" : "images"} selected
            </span>
            <button
              type="button"
              onClick={() => setSelectedMediaIds([])}
              className="text-stone-300 hover:text-white text-xs underline cursor-pointer ml-1"
            >
              Deselect all
            </button>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              disabled={isBulkDeletingMedia}
              onClick={handleBulkDeleteMedia}
              className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Selected Images
            </button>
          </div>
        </div>
      )}

      {/* Media Gallery Grid */}
      {filteredMedia.length === 0 ? (
        <div className="p-12 sm:p-16 rounded-3xl bg-white border border-stone-200 shadow-2xs text-center flex flex-col items-center justify-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-stone-100 border border-stone-200 flex items-center justify-center text-stone-400">
            <FileImage className="w-7 h-7" />
          </div>
          <p className="text-base font-serif font-bold text-stone-800">No media assets found</p>
          <p className="text-xs text-stone-500 max-w-sm">
            {searchQuery
              ? "No files matched your search query."
              : "Upload images above to build your optimized WebP media library."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMedia.map((item) => {
            const isSelected = selectedMediaIds.includes(item.id);
            const savings =
              item.originalSize > 0
                ? Math.round(((item.originalSize - item.size) / item.originalSize) * 100)
                : 0;

            return (
              <div
                key={item.id}
                className={`group relative rounded-2xl bg-white border overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col ${
                  isSelected
                    ? "border-stone-900 ring-2 ring-stone-900/15"
                    : "border-stone-200 hover:border-stone-400"
                }`}
              >
                {/* Image Thumbnail */}
                <div
                  className="relative aspect-square w-full bg-stone-100 cursor-pointer overflow-hidden"
                  onClick={() => setPreviewMedia(item)}
                >
                  <Image
                    src={item.url}
                    alt={item.originalName || item.filename}
                    fill
                    unoptimized={item.url.startsWith("data:")}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Multi-Select Checkbox */}
                  <div
                    className="absolute top-2.5 left-2.5 z-20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectMedia(item.id)}
                      className="w-4 h-4 rounded border-stone-300 bg-white/95 accent-stone-900 cursor-pointer shadow-sm"
                    />
                  </div>

                  {/* WebP Badge */}
                  <div className="absolute top-2.5 left-8 px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-md border border-stone-200 text-[9px] font-mono font-bold text-stone-800 uppercase z-10 shadow-2xs">
                    WEBP
                  </div>

                  {/* Savings Badge */}
                  {savings > 0 && (
                    <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-emerald-600 text-[9px] font-mono font-bold text-white z-10 shadow-2xs">
                      -{savings}%
                    </div>
                  )}

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-stone-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <span className="p-2 rounded-xl bg-white text-stone-900 shadow-md">
                      <ExternalLink className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-3 flex flex-col gap-2 flex-1 justify-between text-xs bg-white">
                  <div>
                    <p
                      className="font-semibold text-stone-900 truncate text-[11px]"
                      title={item.originalName || item.filename}
                    >
                      {item.originalName || item.filename}
                    </p>
                    <div className="flex items-center justify-between text-[10px] text-stone-500 font-mono mt-0.5">
                      <span>{formatBytes(item.size)}</span>
                      {item.width && item.height && (
                        <span>
                          {item.width}×{item.height}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyUrl(item)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer ${
                        copiedId === item.id
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-900"
                      }`}
                      title="Copy URL to clipboard"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-600" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" /> Copy URL
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-lg bg-stone-100 hover:bg-red-50 text-stone-500 hover:text-red-600 transition-colors cursor-pointer"
                      title="Delete asset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Preview Modal */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-md animate-fadeIn"
          onClick={() => setPreviewMedia(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-3xl bg-white border border-stone-200 shadow-2xl overflow-hidden flex flex-col text-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 sm:px-6 border-b border-stone-100 flex justify-between items-center bg-white">
              <div className="min-w-0 pr-4">
                <h3 className="font-serif font-bold text-stone-900 text-base truncate">
                  {previewMedia.originalName || previewMedia.filename}
                </h3>
                <span className="text-[11px] font-mono text-stone-500 block truncate">
                  {previewMedia.url}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewMedia(null)}
                className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full h-[55vh] bg-stone-100 flex items-center justify-center">
              <Image
                src={previewMedia.url}
                alt={previewMedia.originalName}
                fill
                unoptimized={previewMedia.url.startsWith("data:")}
                className="object-contain"
              />
            </div>

            <div className="p-4 sm:px-6 bg-stone-50 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-4 text-stone-500 font-mono text-[11px]">
                {previewMedia.width && previewMedia.height && (
                  <span>
                    Dimensions:{" "}
                    <strong className="text-stone-900">
                      {previewMedia.width}×{previewMedia.height}px
                    </strong>
                  </span>
                )}
                <span>
                  Optimized:{" "}
                  <strong className="text-emerald-700">{formatBytes(previewMedia.size)}</strong>
                </span>
                {previewMedia.originalSize > 0 && (
                  <span>
                    Original:{" "}
                    <strong className="text-stone-700">
                      {formatBytes(previewMedia.originalSize)}
                    </strong>
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyUrl(previewMedia)}
                  className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white font-serif font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                >
                  <Copy className="w-3.5 h-3.5" /> Copy Image URL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
