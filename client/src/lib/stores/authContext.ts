import { createContext } from "react";

export type User = {
  user_id: number;
  user_email: string;
  user_type: number;
};

export type AuthContextType = {
  user: User | null;
  setUser: (user: User | null) => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);