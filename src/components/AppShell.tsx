import React from "react";
import { Navbar } from "./Navbar";
import { SiteFooter } from "./SiteFooter";

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-tactile-desk text-ink">
      <Navbar />
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </div>
  );
};
