"use client";

import { useChat } from "@/hooks/useChat";
import ChatWindow from "./ChatWindow";
import AskBar from "./AskBar";

export default function ChatApp() {
  const { messages, isLoading, sendMessage } = useChat();
  const hasMessages = messages.length > 0;

  // Empty state — ask bar centered on screen, like a search engine home page
  if (!hasMessages) {
    return (
      <div className="relative z-10 min-h-screen w-full flex items-center justify-center px-4">
        <div className="w-full max-w-xl flex flex-col items-center gap-4">
          <h1 className="text-2xl font-medium text-neutral-800 tracking-tight">
            What would you like to know?
          </h1>
          <AskBar onSend={sendMessage} />
        </div>
      </div>
    );
  }

  // Chat state — messages fill the screen, ask bar docks to the bottom
  return (
    <div className="relative z-10 min-h-screen w-full flex flex-col">
      <ChatWindow messages={messages} isLoading={isLoading} />

      <div className="sticky bottom-0 bg-gradient-to-t from-[#F7F6F3] via-[#F7F6F3] to-transparent pt-6 pb-4 px-4">
        <div className="max-w-2xl mx-auto">
          <AskBar onSend={sendMessage} />
        </div>
      </div>
    </div>
  );
}
