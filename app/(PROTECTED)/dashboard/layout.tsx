"use client";

import { useRouter, usePathname } from "next/navigation";
import React from "react";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();

  console.log("pathname", pathname);
  if (pathname == "/dashboard") {
    router.push("/dashboard/overview");
  }
  return <>{children}</>;
};

export default DashboardLayout;
