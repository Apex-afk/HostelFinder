import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../services/supabase";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}

export function FavoritesProvider({ children }) {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch user's favorites from Supabase
  useEffect(() => {
    async function fetchFavorites() {
      if (!currentUser) {
        setFavorites([]);
        return;
      }
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from("favorites")
          .select("listing_id")
          .eq("user_id", currentUser.id);

        if (data) {
          setFavorites(data.map((f) => f.listing_id));
        }
      } catch (error) {
        console.error("Error fetching favorites:", error);
        // Fallback to localStorage
        const saved = localStorage.getItem(`favorites-${currentUser.id}`);
        if (saved) setFavorites(JSON.parse(saved));
      }
      setLoading(false);
    }
    fetchFavorites();
  }, [currentUser]);

  // Add a listing to favorites
  async function addFavorite(listingId) {
    if (!currentUser) return;
    setFavorites((prev) => [...prev, listingId]);
    try {
      await supabase.from("favorites").insert({
        user_id: currentUser.id,
        listing_id: listingId,
      });
    } catch (error) {
      console.error("Error adding favorite:", error);
      const updated = [...favorites, listingId];
      localStorage.setItem(`favorites-${currentUser.id}`, JSON.stringify(updated));
    }
  }

  // Remove a listing from favorites
  async function removeFavorite(listingId) {
    if (!currentUser) return;
    setFavorites((prev) => prev.filter((id) => id !== listingId));
    try {
      await supabase
        .from("favorites")
        .delete()
        .eq("user_id", currentUser.id)
        .eq("listing_id", listingId);
    } catch (error) {
      console.error("Error removing favorite:", error);
      const updated = favorites.filter((id) => id !== listingId);
      localStorage.setItem(`favorites-${currentUser.id}`, JSON.stringify(updated));
    }
  }

  // Check if a listing is in favorites
  function isFavorite(listingId) {
    return favorites.includes(listingId);
  }

  // Toggle favorite
  async function toggleFavorite(listingId) {
    if (isFavorite(listingId)) {
      await removeFavorite(listingId);
    } else {
      await addFavorite(listingId);
    }
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, loading, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
