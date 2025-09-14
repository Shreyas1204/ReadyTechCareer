"use client";

import { ClerkProvider, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { CodeIcon, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";
import { usePathname } from "next/navigation";

const Header = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const navLinks = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/chat", label: "Chat" },
    { href: "/problems", label: "Problems" },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="w-full p-4 px-6 sm:px-8 flex justify-between items-center border-b bg-white dark:bg-gray-950 border-gray-200 dark:border-gray-800 shadow-sm sticky top-0 z-50">
      {/* Left side: Logo and Main Navigation */}
      <div className="flex items-center gap-x-8">
        <Link href="/" className="flex items-center gap-2">
          <CodeIcon className="h-8 w-8 text-primary" />
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">ReadyTechCareer</h1>
        </Link>
        
        <nav className="hidden md:flex items-center gap-x-4">
           <ClerkProvider > 
          <SignedIn>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  pathname === link.href 
                  ? 'bg-gray-100 dark:bg-gray-800 text-primary' 
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}>
                  {link.label}
                </span>
              </Link>
            ))}
          </SignedIn>
           </ClerkProvider> 
        </nav>
      </div>

      {/* Right side: User Actions */}
      <div className="flex items-center gap-4">
        <SignedOut>
          <Link href="/sign-in">
            <button className="px-5 py-2 bg-primary text-white rounded-md hover:bg-primary-hover transition-colors font-medium">
              Get Started
            </button>
          </Link>
        </SignedOut>
        
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        
        <div className="w-[40px] h-[40px] flex items-center justify-center">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-800"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-yellow-500" />
              ) : (
                <Moon className="h-5 w-5 text-gray-800" />
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;