"use client";

import Sidebar from "@/components/layout/Sidebar";
import TopBar from "@/components/layout/TopBar";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import { useAuth } from "../(context)/AuthContext";
import { getLocalStorage } from "@/common";
import { getBrands } from "./dashboard/brand/action";
import { useAura } from "../(context)/AuraContext";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => {
  const token = getLocalStorage<string>("token");
  const { loggedIn } = useAuth();
  const { brandData, setBrandData } = useAura();

  const router = useRouter();

  if (!token) {
    router.push("/");
  }

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const data = await getBrands();

        if (data.length > 0) {
          setBrandData(data[0]);
        }
      } catch (err) {
        console.error("Failed to fetch brands:", err);
      }
    };

    fetchBrands();
  }, [setBrandData]);

  useEffect(() => {
    console.log("brandData i pro layout", brandData);
  }, [brandData]);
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
