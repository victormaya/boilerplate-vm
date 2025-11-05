"use client";

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  ReactNode,
  useEffect,
} from "react";

type SettingsState = {
  theme: "light" | "dark";
  language: "pt" | "en";
};

type SettingsContextType = {
  settings: SettingsState;
  toggleTheme: () => void;
  setLanguage: (lang: "pt" | "en") => void;
};

const initialState: SettingsState = {
  theme: "light",
  language: "pt",
};

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined
);

export const SettingsProvider = ({ children }: { children: ReactNode }) => {
  const [settings, setSettings] = useState<SettingsState>(initialState);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(settings.theme);
    root.setAttribute("data-theme", settings.theme);
  }, [settings.theme]);

  const toggleTheme = () => {
    setSettings((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  };

  const setLanguage = (lang: "pt" | "en") => {
    setSettings((prev) => ({
      ...prev,
      language: lang,
    }));
  };

  const value = useMemo(
    () => ({
      settings,
      toggleTheme,
      setLanguage,
    }),
    [settings]
  );

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error("useSettings deve ser usado dentro de um SettingsProvider");
  }
  return context;
};
