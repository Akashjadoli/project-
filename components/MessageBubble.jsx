"use client";

import { FileText } from "lucide-react";

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={[
          "max-w-[75%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-6",
          isUser
            ? "bg-neutral-900 text-white rounded-br-sm"
            : "bg-neutral-100 text-neutral-900 rounded-bl-sm",
        ].join(" ")}
      >
        {message.attachments?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {message.attachments.map((a) => (
              <div
                key={a.id}
                className={[
                  "flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px]",
                  isUser ? "bg-white/15" : "bg-white",
                ].join(" ")}
              >
                {a.preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={a.preview}
                    alt={a.file.name}
                    className="w-4 h-4 rounded object-cover"
                  />
                ) : (
                  <FileText className="w-3.5 h-3.5" />
                )}
                <span className="truncate max-w-[100px]">{a.file.name}</span>
              </div>
            ))}
          </div>
        )}
        <p className="whitespace-pre-wrap">{message.text}</p>
      </div>
    </div>
  );
}
