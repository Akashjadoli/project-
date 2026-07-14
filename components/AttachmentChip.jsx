"use client";

import { X, FileText } from "lucide-react";

export default function AttachmentChip({ attachment, onRemove }) {
  const { file, preview } = attachment;

  return (
    <div className="group relative flex items-center gap-2 bg-neutral-50 border border-neutral-200 rounded-lg pl-2 pr-6 py-1 max-w-[150px]">
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={preview}
          alt={file.name}
          className="w-5 h-5 rounded object-cover flex-shrink-0"
        />
      ) : (
        <FileText className="w-3.5 h-3.5 text-neutral-400 flex-shrink-0" />
      )}
      <span className="text-[11px] text-neutral-700 truncate">
        {file.name}
      </span>
      <button
        onClick={onRemove}
        className="absolute right-1 top-1/2 -translate-y-1/2 w-3.5 h-3.5 flex items-center justify-center rounded-full text-neutral-400 opacity-0 group-hover:opacity-100 hover:text-red-500 transition-all"
        aria-label={`Remove ${file.name}`}
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
}
