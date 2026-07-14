"use client";

import { useState, useCallback } from "react";

// This hook manages the list of attached files (images + any file type).
// No file-count limit — user can attach as many as they want.
export function useAttachments() {
  const [attachments, setAttachments] = useState([]); // [{ id, file, preview }]

  const addFiles = useCallback((fileList) => {
    const incoming = Array.from(fileList);

    const mapped = incoming.map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${Math.random()}`,
      file,
      preview: file.type.startsWith("image/")
        ? URL.createObjectURL(file)
        : null,
    }));

    setAttachments((prev) => [...prev, ...mapped]);
  }, []);

  const removeAttachment = useCallback((id) => {
    setAttachments((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target?.preview) URL.revokeObjectURL(target.preview);
      return prev.filter((a) => a.id !== id);
    });
  }, []);

  const clearAttachments = useCallback(() => {
    setAttachments((prev) => {
      prev.forEach((a) => a.preview && URL.revokeObjectURL(a.preview));
      return [];
    });
  }, []);

  return { attachments, addFiles, removeAttachment, clearAttachments };
}