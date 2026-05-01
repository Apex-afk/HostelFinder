import { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "../services/supabase";

const AuthContext = createContext();

// Custom hook to use auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState("user");
  const [loading, setLoading] = useState(true);

  // Sign up with email/password
  async function signup(email, password, displayName) {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { display_name: displayName },
        },
      });
      if (error) throw error;

      // Create user profile in profiles table
      const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || "admin@hostelfinder.com";
      const role = email === adminEmail ? "admin" : "user";

      if (data.user) {
        await supabase.from("profiles").upsert({
          id: data.user.id,
          email,
          display_name: displayName,
          photo_url: null,
          role,
          created_at: new Date().toISOString(),
        });
      }
      return data;
    } catch (error) {
      throw error;
    }
  }

  // Login with email/password
  async function login(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  }

  // Login with Google
  async function loginWithGoogle() {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
    return data;
  }

  // Logout
  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  // Fetch user role from profiles table
  async function fetchUserRole(userId) {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();

      if (data) {
        setUserRole(data.role || "user");
      } else {
        setUserRole("user");
      }
    } catch (error) {
      console.error("Error fetching user role:", error);
      setUserRole("user");
    }
  }

  // Ensure profile exists (for Google OAuth users)
  async function ensureProfile(user) {
    try {
      const { data: existing } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .single();

      if (!existing) {
        const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || "admin@hostelfinder.com";
        const role = user.email === adminEmail ? "admin" : "user";

        await supabase.from("profiles").upsert({
          id: user.id,
          email: user.email,
          display_name: user.user_metadata?.display_name || user.user_metadata?.full_name || user.email?.split("@")[0],
          photo_url: user.user_metadata?.avatar_url || null,
          role,
          created_at: new Date().toISOString(),
        });
      }
    } catch (err) {
      console.error("Error ensuring profile:", err);
    }
  }

  // Listen for auth state changes
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      const user = session?.user || null;
      setCurrentUser(user);
      if (user) {
        ensureProfile(user);
        fetchUserRole(user.id);
      }
      setLoading(false);
    });

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const user = session?.user || null;
        setCurrentUser(user);
        if (user) {
          await ensureProfile(user);
          await fetchUserRole(user.id);
        } else {
          setUserRole("user");
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  // Helper to get display name from user object
  function getDisplayName(user) {
    if (!user) return "User";
    return (
      user.user_metadata?.display_name ||
      user.user_metadata?.full_name ||
      user.email?.split("@")[0] ||
      "User"
    );
  }

  const value = {
    currentUser,
    userRole,
    loading,
    signup,
    login,
    loginWithGoogle,
    logout,
    getDisplayName,
    isAdmin: userRole === "admin",
    isOwner: userRole === "owner" || userRole === "admin",
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
