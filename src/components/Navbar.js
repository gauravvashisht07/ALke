"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 bg-white/80 backdrop-blur border-b border-zinc-200 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <a href="#home" className="flex items-center">
          <Image
            src="/logo.png"
            alt="ALKE Fire Protection Logo"
            width={150}
            height={40}
            priority
            className="w-[120px] md:w-[150px] h-auto object-contain"
          />
        </a>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-zinc-600 font-medium">
          <li>
            <a href="#home" className="hover:text-sky-600 transition">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-sky-600 transition">
              About
            </a>
          </li>
          <li>
            <a href="#products" className="hover:text-sky-600 transition">
              Products
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-sky-600 transition">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className="w-6 h-0.5 bg-zinc-800"></span>
          <span className="w-6 h-0.5 bg-zinc-800"></span>
          <span className="w-6 h-0.5 bg-zinc-800"></span>
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-zinc-200">
          <ul className="flex flex-col px-6 py-4 gap-4 text-zinc-700 font-medium">
            <li>
              <a
                href="#home"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#products"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Products
              </a>
            </li>
            <li>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="hover:text-sky-600 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
