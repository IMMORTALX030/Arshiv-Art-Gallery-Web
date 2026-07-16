"use client";

import React from "react";
import { ThemeProvider } from "@/context/ThemeContext";
import { CountryProvider } from "@/context/CountryContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <CountryProvider>
        {children}
      </CountryProvider>
    </ThemeProvider>
  );
}
