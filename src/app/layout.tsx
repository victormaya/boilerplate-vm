import { Rubik } from "next/font/google";
import "./globals.css";

import { SettingsProvider } from "@/context/SettingsContext";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata = {
  title: "Boilerplate de Victor Maya",
  description: "",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-Br">
      <body className={rubik.variable}>
        <SettingsProvider>
          <div style={{ padding: "0 16px" }} className="defaultContainer">
            {children}
          </div>
        </SettingsProvider>
      </body>
    </html>
  );
}
