"use client";

import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import { useRouter } from "next/navigation";
import React from "react";
import { useAuth } from "../(context)/AuthContext";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  const { loggedIn } = useAuth();

  const router = useRouter();

  // if (!loggedIn) {
  //   router.push("/");
  // }
  return (
    <div className="flex h-screen overflow-hidden bg-aura-deep">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

export default ProtectedLayout;
