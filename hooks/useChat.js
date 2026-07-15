"use client";

import { useState, useCallback } from "react";

// Holds the conversation: an array of { id, role, text, attachments }.
// role is either "user" or "assistant".
export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async ({ text, attachments }) => {
    const userMessage = {
      id: `user-${Date.now()}-${Math.random()}`,
      role: "user",
      text,
      attachments,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    let replyText;

    try {
      const formData = new FormData();
      formData.append("query", text);
      attachments.forEach((a) => formData.append("files", a.file));

      const res = await fetch("/api/ask", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        // Server sent back a clear error message (e.g. missing API key)
        replyText = `Error: ${data.error || "Something went wrong."}`;
      } else {
        replyText = data.answer;
      }
    } catch (err) {
      console.error("Failed to reach /api/ask:", err);
      replyText = "Couldn't reach the server. Please try again.";
    }

    const assistantMessage = {
      id: `assistant-${Date.now()}-${Math.random()}`,
      role: "assistant",
      text: replyText,
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setIsLoading(false);
  }, []);

  return { messages, isLoading, sendMessage };
}