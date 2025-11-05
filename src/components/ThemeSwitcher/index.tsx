"use client";

import { useSettings } from "@/context/SettingsContext";
import { Button } from "../Button";

export const ThemeSwitcher = () => {
  const { settings, toggleTheme } = useSettings();

  return (
    <div style={{ padding: "20px", border: "1px solid #ccc" }}>
      <p>
        Tema atual: <strong>{settings.theme}</strong>
      </p>
      <Button onClick={toggleTheme}>
        Mudar para {settings.theme === "light" ? "Dark" : "Light"}
      </Button>
    </div>
  );
};
