"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { isFirebaseConfigured, type MockUser } from "@/infrastructure/firebase/client";

interface AuthContextValue {
  user: MockUser | null;
  loading: boolean;
  configured: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [loading, setLoading] = useState(false);
  const configured = isFirebaseConfigured();

  async function signIn(email: string, _password: string) {
    setLoading(true);
    setUser({
      uid: "user-demo-01",
      email,
      displayName: "Investigador Principal",
    });
    setLoading(false);
  }

  async function signOutUser() {
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, configured, signIn, signOutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
}
