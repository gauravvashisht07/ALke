import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "ALKE Fire Protection | Industrial Fire Safety Manufacturer",
  description:
    "ALKE Fire Protection is a trusted manufacturer of fire-retardant uniforms, protective clothing, fire blankets, gloves, and industrial fire safety solutions in India.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-zinc-800 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
