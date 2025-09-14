"use client";

import Link from "next/link";
import LottieAnimation from "@/components/LottieAnimation";

export default function HeroSection() {
  return (
    <main className="flex-grow flex items-center">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-bold leading-tight mb-4 text-gray-900 dark:text-white">
            Build, Test, and Visualize on a Single Platform
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8">
            From secure authentication to interactive DSA visualizations and an AI-powered chatbot, DevPlatform provides all the tools you need to excel.
          </p>
          <Link href="/dashboard">
            <button className="px-8 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-colors">
              Explore the Tools
            </button>
          </Link>
        </div>

        <div className="w-full h-full">
          <LottieAnimation />
        </div>

      </div>
    </main>
  );
}