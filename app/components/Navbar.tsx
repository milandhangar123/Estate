"use client";

import Link from "next/link";
import { useTheme } from "../providers/ThemeProvider";
import { useState, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="flex items-center justify-between p-4 md:p-6 shadow-md bg-white dark:bg-slate-900 sticky top-0 z-50 transition-colors duration-300">
      <Link
        href="/"
        className="text-2xl md:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 tracking-tight"
      >
        EstateHub
      </Link>

      <nav className="hidden md:flex space-x-8 text-sm md:text-[17px] font-medium text-slate-700 dark:text-slate-300">
        <Link
          href="/"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Buy
        </Link>
        <Link
          href="/search"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Search
        </Link>
        <Link
          href="/list-property"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          List
        </Link>
        <Link
          href="/become-agent"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Agent
        </Link>
        <Link
          href="/blog"
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          Blog
        </Link>
      </nav>

      <div className="hidden md:flex items-center space-x-3 md:space-x-5">
        <Link
          href="/login"
          className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline text-sm md:text-base"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="bg-indigo-600 dark:bg-indigo-500 text-white px-4 md:px-5 py-2 rounded-xl font-semibold hover:bg-indigo-700 dark:hover:bg-indigo-600 transition text-sm md:text-base"
        >
          Sign Up
        </Link>

        {mounted && (
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 text-lg md:text-xl transition-all duration-300 hover:scale-110"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        )}
      </div>

      <button
        className="md:hidden text-2xl text-slate-800 dark:text-slate-100"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white dark:bg-slate-900 shadow-lg md:hidden flex flex-col p-4 space-y-3 z-40">
          <Link
            href="/"
            className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            onClick={handleNavClick}
          >
            Buy
          </Link>
          <Link
            href="/search"
            className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            onClick={handleNavClick}
          >
            Search
          </Link>
          <Link
            href="/list-property"
            className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            onClick={handleNavClick}
          >
            List Property
          </Link>
          <Link
            href="/become-agent"
            className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            onClick={handleNavClick}
          >
            Become Agent
          </Link>
          <Link
            href="/blog"
            className="text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            onClick={handleNavClick}
          >
            Blog
          </Link>
          <hr className="dark:border-slate-700" />
          <Link
            href="/login"
            className="text-indigo-600 dark:text-indigo-400 py-2"
            onClick={handleNavClick}
          >
            Login
          </Link>
          <Link
            href="/signup"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-center"
            onClick={handleNavClick}
          >
            Sign Up
          </Link>
          {mounted && (
            <button
              onClick={() => {
                toggleTheme();
                setMenuOpen(false);
              }}
              className="text-left text-slate-700 dark:text-slate-300 hover:text-indigo-600 py-2"
            >
              {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
