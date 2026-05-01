export default function ChatMessage({ message, isOwn }) {
  function formatTime(timestamp) {
    if (!timestamp) return "";
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <div className={`flex ${isOwn ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
          isOwn
            ? "bg-primary-600 text-white rounded-br-md"
            : "bg-gray-100 dark:bg-dark-700 text-gray-900 dark:text-white rounded-bl-md"
        }`}
      >
        {!isOwn && (
          <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 mb-1">
            {message.sender_name || message.senderName}
          </p>
        )}
        <p className="text-sm leading-relaxed">{message.text}</p>
        <p
          className={`text-[10px] mt-1 ${
            isOwn ? "text-white/60" : "text-gray-400 dark:text-dark-500"
          }`}
        >
          {formatTime(message.created_at || message.createdAt)}
        </p>
      </div>
    </div>
  );
}
