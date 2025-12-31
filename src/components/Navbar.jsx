import React, { useState, useEffect } from "react";
import { Code2 } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] px-6 pt-6 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto bg-white/95 backdrop-blur-xl rounded-2xl shadow-lg border border-gray-200/80 transition-all duration-300 pointer-events-auto ${
          scrolled ? "shadow-2xl py-3" : "py-4"
        }`}
      >
        <div className="px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Code2 className="w-5 h-5 text-white relative z-10" />
            </div>
            <div>
              <span className="text-2xl font-black tracking-tight">DevAPI</span>
              <div className="flex items-center gap-2 -mt-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  LIVE
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Links - Centered */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <a
              href="#features"
              className="text-sm font-semibold text-gray-700 hover:text-black transition-colors relative group"
            >
              Features
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
            </a>
            <a
              href="#integrations"
              className="text-sm font-semibold text-gray-700 hover:text-black transition-colors relative group"
            >
              Integrations
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
            </a>
            <a
              href="#docs"
              className="text-sm font-semibold text-gray-700 hover:text-black transition-colors relative group"
            >
              Docs
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
            </a>
            <a
              href="#pricing"
              className="text-sm font-semibold text-gray-700 hover:text-black transition-colors relative group"
            >
              Pricing
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-sm font-semibold text-gray-700 hover:text-black transition px-4 py-2">
              Sign in
            </button>
            <button
              data-cursor-text="START"
              className="magnetic px-6 py-2.5 bg-black text-white text-sm font-bold rounded-xl hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-2xl hover:scale-105 relative overflow-hidden group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10">Get started</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
