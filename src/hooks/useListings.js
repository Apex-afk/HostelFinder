import { useState, useEffect, useMemo } from "react";
import { supabase } from "../services/supabase";
import { SAMPLE_LISTINGS } from "../utils/constants";

/**
 * Custom hook for fetching and filtering listings
 * Falls back to sample data if Supabase is unavailable
 */
export function useListings(filters = {}) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingDemo, setUsingDemo] = useState(false);

  // Fetch listings from Supabase or fall back to demo data
  useEffect(() => {
    async function fetchListings() {
      setLoading(true);
      setError(null);
      try {
        const { data, error: fetchError } = await supabase
          .from("listings")
          .select("*")
          .eq("status", "approved");

        if (fetchError) throw fetchError;

        if (!data || data.length === 0) {
          // Use sample data if Supabase is empty
          setListings(SAMPLE_LISTINGS);
          setUsingDemo(true);
        } else {
          setListings(data);
          setUsingDemo(false);
        }
      } catch (err) {
        console.warn("Supabase unavailable, using demo data:", err.message);
        setListings(SAMPLE_LISTINGS);
        setUsingDemo(true);
      }
      setLoading(false);
    }

    fetchListings();
  }, []);

  // Apply client-side filters
  const filteredListings = useMemo(() => {
    let result = [...listings];

    // Search query filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (l) =>
          l.title.toLowerCase().includes(searchLower) ||
          l.location.toLowerCase().includes(searchLower) ||
          l.description.toLowerCase().includes(searchLower)
      );
    }

    // Location filter
    if (filters.location && filters.location !== "all") {
      result = result.filter((l) => l.location === filters.location);
    }

    // Gender filter
    if (filters.gender && filters.gender !== "all") {
      result = result.filter((l) => l.gender === filters.gender);
    }

    // Price range filter
    if (filters.priceMin !== undefined) {
      result = result.filter((l) => l.price >= filters.priceMin);
    }
    if (filters.priceMax !== undefined && filters.priceMax !== Infinity) {
      result = result.filter((l) => l.price <= filters.priceMax);
    }

    // Amenities filter
    if (filters.amenities && filters.amenities.length > 0) {
      result = result.filter((l) =>
        filters.amenities.every((a) => l.amenities?.includes(a))
      );
    }

    // Nearby college filter
    if (filters.college) {
      result = result.filter((l) =>
        l.nearbyColleges?.some((c) =>
          c.toLowerCase().includes(filters.college.toLowerCase())
        )
      );
    }

    // Sort
    switch (filters.sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "newest":
      default:
        result.sort((a, b) => {
          const dateA = new Date(a.created_at || a.createdAt);
          const dateB = new Date(b.created_at || b.createdAt);
          return dateB - dateA;
        });
        break;
    }

    return result;
  }, [listings, filters]);

  return { listings: filteredListings, allListings: listings, loading, error, usingDemo };
}
