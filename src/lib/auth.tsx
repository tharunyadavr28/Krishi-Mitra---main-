import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  id: string;
  full_name: string;
  phone: string;
  preferred_lang: string;
  state: string | null;
  district: string | null;
};

export type AppRole = "admin" | "farmer";

type AuthContextType = {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  role: AppRole | null;
  isAdmin: boolean;
  loading: boolean;
  signUp: (input: SignUpInput) => Promise<{ error: string | null }>;
  signIn: (phone: string, password: string) => Promise<{ error: string | null }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

export type SignUpInput = {
  fullName: string;
  phone: string;
  password: string;
  preferredLang: string;
  state?: string;
  district?: string;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

function phoneToEmail(phone: string): string {
  return `${normalizePhone(phone)}@krishimitra.app`;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfileAndRole = async (uid: string) => {
    const [profileRes, roleRes] = await Promise.all([
      supabase
        .from("profiles")
        .select("id, full_name, phone, preferred_lang, state, district")
        .eq("id", uid)
        .maybeSingle(),
      supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", uid),
    ]);
    setProfile((profileRes.data as Profile | null) ?? null);
    const roles = (roleRes.data ?? []) as { role: AppRole }[];
    if (roles.some((r) => r.role === "admin")) setRole("admin");
    else if (roles.length > 0) setRole(roles[0].role);
    else setRole(null);
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (newSession?.user) {
        setTimeout(() => {
          void loadProfileAndRole(newSession.user.id);
        }, 0);
      } else {
        setProfile(null);
        setRole(null);
      }
    });

    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) void loadProfileAndRole(s.user.id);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp: AuthContextType["signUp"] = async ({
    fullName, phone, password, preferredLang, state, district,
  }) => {
    const normalized = normalizePhone(phone);
    if (normalized.length < 10) return { error: "Please enter a valid phone number" };
    const email = phoneToEmail(phone);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: {
          full_name: fullName,
          phone: normalized,
          preferred_lang: preferredLang,
          state: state ?? "",
          district: district ?? "",
        },
      },
    });
    if (error) return { error: error.message };
    return { error: null };
  };

  const signIn: AuthContextType["signIn"] = async (phone, password) => {
    const email = phoneToEmail(phone);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: "Invalid phone number or password" };
    return { error: null };
  };

  const signInWithEmail: AuthContextType["signInWithEmail"] = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: "Invalid email or password" };
    return { error: null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  const refreshProfile = async () => {
    if (user) await loadProfileAndRole(user.id);
  };

  return (
    <AuthContext.Provider
      value={{
        session, user, profile, role,
        isAdmin: role === "admin",
        loading, signUp, signIn, signInWithEmail, signOut, refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
