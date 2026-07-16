"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Country = "IN" | "US";

interface CountryContextType {
  country: Country;
  setCountry: (country: Country) => void;
  isAutoDetected: boolean;
  isLoading: boolean;
}

const CountryContext = createContext<CountryContextType | undefined>(undefined);

export const CountryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [country, setCountryState] = useState<Country>("US");
  const [isAutoDetected, setIsAutoDetected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Read manual selection from localStorage on load or run auto-detect
  useEffect(() => {
    const saved = localStorage.getItem("user-country") as Country | null;
    if (saved && (saved === "IN" || saved === "US")) {
      setTimeout(() => {
        setCountryState(saved);
        setIsAutoDetected(false);
        setIsLoading(false);
      }, 0);
      return;
    }

    // Attempt geolocation
    const detectCountry = async () => {
      try {
        const response = await fetch("https://ipapi.co/json/");
        if (!response.ok) throw new Error("Failed to detect location");
        const data = await response.json();
        
        if (data.country_code === "IN") {
          setCountryState("IN");
        } else {
          setCountryState("US");
        }
        setIsAutoDetected(true);
      } catch (error) {
        console.warn("Geolocation API failed, falling back to timezone:", error);
        
        // Timezone based heuristic fallback
        try {
          const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
          if (tz && (tz.includes("Calcutta") || tz.includes("Kolkata") || tz.includes("India") || tz === "Asia/Kolkata")) {
            setCountryState("IN");
          } else {
            setCountryState("US");
          }
        } catch {
          setCountryState("US"); // Default to US
        }
        setIsAutoDetected(true);
      } finally {
        setIsLoading(false);
      }
    };

    detectCountry();
  }, []);

  const setCountry = (newCountry: Country) => {
    setCountryState(newCountry);
    setIsAutoDetected(false);
    localStorage.setItem("user-country", newCountry);
  };

  return (
    <CountryContext.Provider value={{ country, setCountry, isAutoDetected, isLoading }}>
      {children}
    </CountryContext.Provider>
  );
};

export const useCountry = () => {
  const context = useContext(CountryContext);
  if (!context) {
    throw new Error("useCountry must be used within a CountryProvider");
  }
  return context;
};
