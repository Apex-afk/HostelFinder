import { useState, useRef, useEffect } from "react";
import { Send, ArrowLeft } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../hooks/useChat";
import ChatMessage from "./ChatMessage";
import LoadingSpinner from "../ui/LoadingSpinner";

export default function ChatWindow({ chatId, recipientName, onBack }) {
  const { currentUser } = useAuth();
  const { messages, loading, sendMessage } = useChat(chatId);
  const [text, setText] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    if (!text.trim()) return;
    await sendMessage(text);
    setText("");
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-200 dark:border-dark-700">
        {onBack && (
          <button
            onClick={onBack}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-500 dark:text-dark-400" />
          </button>
        )}
        <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 
                        flex items-center justify-center">
          <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
            {recipientName?.charAt(0)?.toUpperCase() || "?"}
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {recipientName || "Chat"}
          </p>
          <p className="text-xs text-green-500">Online</p>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {loading ? (
          <LoadingSpinner className="py-10" />
        ) : messages.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sm text-gray-400 dark:text-dark-500">
              No messages yet. Start the conversation!
            </p>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg}
              isOwn={msg.sender_id === currentUser?.id || msg.senderId === currentUser?.id}
            />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-3 p-4 border-t border-gray-200 dark:border-dark-700"
      >
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="input-field flex-1"
          id="chat-input"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="btn-primary !p-3 !rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          id="chat-send-btn"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}
