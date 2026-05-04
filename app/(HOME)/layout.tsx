"use client";

import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import React, { useEffect } from "react";
import { useAura } from "../(context)/AuraContext";
import { getBrands } from "../(PROTECTED)/dashboard/brand/action";

const HomeLayout = ({ children }: { children: React.ReactNode }) => {
  const { setBrandData } = useAura();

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
  return (
    <div>
      <Navbar />
      <main className="global-containerrr">{children}</main>
      <Footer />
    </div>
  );
};

export default HomeLayout;
