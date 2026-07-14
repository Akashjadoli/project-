"use client"; // needed: uses useState, useRef, and event handlers

import { useState, useRef } from "react";
import { Plus, ArrowUp } from "lucide-react";
import { useAttachments } from "@/hooks/useAttachments";
import AttachmentChip from "./AttachmentChip";

export default function AskBar() {
  const [query, setQuery] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const { attachments, addFiles, removeAttachment, clearAttachments } =
    useAttachments();

  const fileInputRef = useRef(null);
  const textareaRef = useRef(null);

  // --- Attach via the plus icon ---
  const handlePlusClick = () => fileInputRef.current?.click();

  const handleFileSelect = (e) => {
    if (e.target.files?.length) addFiles(e.target.files);
    e.target.value = ""; // allow re-selecting the same file later
  };

  // --- Drag & drop directly onto the bar itself (no separate drop zone) ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    const items = e.dataTransfer.items;
    const files = [];

    if (items) {
      for (let i = 0; i < items.length; i++) {
        const entry = items[i].webkitGetAsEntry?.();
        if (entry && !entry.isFile) continue; // skip folders, files only
        const file = items[i].getAsFile();
        if (file) files.push(file);
      }
    } else {
      files.push(...Array.from(e.dataTransfer.files));
    }

    if (files.length) addFiles(files);
  };

  // --- Auto-growing textarea ---
  const handleQueryChange = (e) => {
    setQuery(e.target.value);
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = Math.min(el.scrollHeight, 160) + "px";
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const canSubmit = query.trim().length > 0 || attachments.length > 0;

  const handleSubmit = () => {
    if (!canSubmit) return;

    // TODO: this is where the Gemini API call will go later
    console.log("Query:", query);
    console.log("Files:", attachments.map((a) => a.file));

    setQuery("");
    clearAttachments();
    if (textareaRef.current) textareaRef.current.style.height = "auto";
  };

  return (
    // Independently centered on the full viewport — like a search engine home page
    <div className="relative z-10 min-h-screen w-full flex items-center justify-center px-4">
      <div className="w-full max-w-xl flex flex-col items-center gap-4">
        <h1 className="text-2xl font-medium text-neutral-800 tracking-tight">
          What would you like to know?
        </h1>

        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={[
            "relative w-full rounded-2xl border bg-white transition-all duration-200 ease-out",
            isDragging
              ? "border-neutral-900 shadow-[0_2px_24px_rgba(0,0,0,0.10)]"
              : isFocused
              ? "border-neutral-400 shadow-[0_2px_16px_rgba(0,0,0,0.06)]"
              : "border-neutral-200 shadow-[0_1px_6px_rgba(0,0,0,0.04)]",
          ].join(" ")}
        >
          {isDragging && (
            <div className="absolute inset-0 z-10 flex items-center justify-center rounded-2xl bg-neutral-50/90 pointer-events-none">
              <span className="text-neutral-600 text-sm font-medium">
                Drop to attach
              </span>
            </div>
          )}

          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 px-4 pt-3">
              {attachments.map((a) => (
                <AttachmentChip
                  key={a.id}
                  attachment={a}
                  onRemove={() => removeAttachment(a.id)}
                />
              ))}
            </div>
          )}

          <div className="flex items-end gap-1.5 px-3 py-3">
            <button
              onClick={handlePlusClick}
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
              aria-label="Attach files"
              title="Attach files or images"
            >
              <Plus className="w-[18px] h-[18px]" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*,.pdf,.doc,.docx,.txt,.csv,.xlsx"
              onChange={handleFileSelect}
              className="hidden"
            />

            <textarea
              ref={textareaRef}
              value={query}
              onChange={handleQueryChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              rows={1}
              placeholder="Ask anything..."
              className="flex-1 resize-none bg-transparent text-neutral-900 placeholder-neutral-400 text-[14.5px] leading-6 py-1 outline-none max-h-40"
            />

            <button
              onClick={handleSubmit}
              disabled={!canSubmit}
              className={[
                "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200",
                canSubmit
                  ? "bg-neutral-900 text-white hover:bg-neutral-700"
                  : "bg-neutral-100 text-neutral-300 cursor-not-allowed",
              ].join(" ")}
              aria-label="Send"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {attachments.length > 0 && (
          <span className="text-xs text-neutral-400">
            {attachments.length} file{attachments.length > 1 ? "s" : ""}{" "}
            attached
          </span>
        )}
      </div>
    </div>
  );
}
