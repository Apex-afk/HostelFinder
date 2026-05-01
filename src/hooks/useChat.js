import { useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "../context/AuthContext";

/**
 * Custom hook for real-time chat functionality using Supabase Realtime
 */
export function useChat(chatId) {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch existing messages and subscribe to new ones
  useEffect(() => {
    if (!chatId) {
      setMessages([]);
      setLoading(false);
      return;
    }

    // Fetch existing messages
    async function fetchMessages() {
      try {
        const { data, error } = await supabase
          .from("messages")
          .select("*")
          .eq("chat_id", chatId)
          .order("created_at", { ascending: true });

        if (data) {
          setMessages(data);
        }
      } catch (error) {
        console.error("Error fetching messages:", error);
      }
      setLoading(false);
    }

    fetchMessages();

    // Subscribe to new messages in real-time
    const channel = supabase
      .channel(`chat-${chatId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `chat_id=eq.${chatId}`,
        },
        (payload) => {
          setMessages((prev) => [...prev, payload.new]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [chatId]);

  // Send a message
  async function sendMessage(text) {
    if (!chatId || !currentUser || !text.trim()) return;

    try {
      const { error } = await supabase.from("messages").insert({
        chat_id: chatId,
        text: text.trim(),
        sender_id: currentUser.id,
        sender_name:
          currentUser.user_metadata?.display_name ||
          currentUser.user_metadata?.full_name ||
          "User",
      });
      if (error) throw error;
    } catch (error) {
      console.error("Error sending message:", error);
    }
  }

  return { messages, loading, sendMessage };
}
