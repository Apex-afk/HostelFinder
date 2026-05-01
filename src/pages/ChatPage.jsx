import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageSquare, Search } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import ChatWindow from "../components/chat/ChatWindow";
import { SAMPLE_LISTINGS } from "../utils/constants";

export default function ChatPage() {
  const { currentUser } = useAuth();
  const [searchParams] = useSearchParams();
  const [selectedChat, setSelectedChat] = useState(null);

  const ownerParam = searchParams.get("owner");
  const listingParam = searchParams.get("listing");

  // Generate demo chat list from listings
  const chatList = SAMPLE_LISTINGS.slice(0, 5).map((listing) => ({
    id: `chat-${listing.id}`,
    recipientName: listing.ownerName,
    listingTitle: listing.title,
    lastMessage: "Hi, I'm interested in your PG.",
    time: "2m ago",
    unread: Math.random() > 0.5,
  }));

  // If coming from a listing page, pre-select that chat
  const activeChatId = selectedChat?.id || 
    (ownerParam ? `chat-${listingParam}` : null);

  const activeChat = selectedChat || 
    (ownerParam ? chatList.find(c => c.id === `chat-${listingParam}`) : null) ||
    (ownerParam ? {
      id: `chat-${listingParam}`,
      recipientName: SAMPLE_LISTINGS.find(l => l.id === listingParam)?.ownerName || "Owner",
      listingTitle: SAMPLE_LISTINGS.find(l => l.id === listingParam)?.title || "Property",
    } : null);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
          <MessageSquare className="w-7 h-7 text-primary-600 dark:text-primary-400" />
          Messages
        </h1>

        <div className="card overflow-hidden" style={{ height: "calc(100vh - 200px)" }}>
          <div className="flex h-full">
            {/* Chat list */}
            <div className={`w-full md:w-80 border-r border-gray-200 dark:border-dark-700 flex flex-col
                            ${activeChat ? "hidden md:flex" : "flex"}`}>
              {/* Search */}
              <div className="p-4 border-b border-gray-200 dark:border-dark-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    className="input-field pl-9 !py-2 text-sm"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {chatList.map((chat) => (
                  <button
                    key={chat.id}
                    onClick={() => setSelectedChat(chat)}
                    className={`w-full text-left px-4 py-3 border-b border-gray-100 dark:border-dark-700/50 
                               hover:bg-gray-50 dark:hover:bg-dark-800 transition-colors
                               ${activeChatId === chat.id ? "bg-primary-50 dark:bg-primary-900/20" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 
                                      flex items-center justify-center flex-shrink-0">
                        <span className="text-sm font-bold text-primary-600 dark:text-primary-400">
                          {chat.recipientName?.charAt(0)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                            {chat.recipientName}
                          </p>
                          <span className="text-xs text-gray-400 dark:text-dark-500">{chat.time}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-dark-400 truncate">{chat.lastMessage}</p>
                        <p className="text-[10px] text-primary-600 dark:text-primary-400 truncate">{chat.listingTitle}</p>
                      </div>
                      {chat.unread && (
                        <div className="w-2.5 h-2.5 rounded-full bg-primary-600 flex-shrink-0" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Chat window */}
            <div className={`flex-1 ${!activeChat ? "hidden md:flex" : "flex"}`}>
              {activeChat ? (
                <div className="flex-1">
                  <ChatWindow
                    chatId={activeChat.id}
                    recipientName={activeChat.recipientName}
                    onBack={() => setSelectedChat(null)}
                  />
                </div>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center p-8">
                  <div>
                    <MessageSquare className="w-16 h-16 text-gray-300 dark:text-dark-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-dark-300 mb-2">
                      Select a conversation
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-dark-400">
                      Choose a chat from the sidebar to start messaging
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
