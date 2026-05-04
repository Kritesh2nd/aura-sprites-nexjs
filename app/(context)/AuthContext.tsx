"use client";

import { ADMIN_PROFILE_DEFAULT } from "@/constants";
import { AdminProfile } from "@/types";
import { createContext, useContext, useState, ReactNode } from "react";

type AuthContextType = {
  loggedIn: boolean;
  setLoggedIn: (loggedIn: boolean) => void;
  accessToken: string;
  setAccessToken: (accessToken: string) => void;
  profile: AdminProfile;
  setProfile: (profile: AdminProfile) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};

type AuthProviderProps = {
  children: ReactNode;
};

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [profile, setProfile] = useState<AdminProfile>(ADMIN_PROFILE_DEFAULT);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string>("");

  return (
    <AuthContext.Provider
      value={{
        profile,
        setProfile,
        loggedIn,
        setLoggedIn,
        accessToken,
        setAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
