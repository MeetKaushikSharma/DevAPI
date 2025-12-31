import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Sparkles, Code2, Zap, Cpu, Database } from "lucide-react";

export default function AdvancedHero() {
  const heroRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  // Smooth scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // 3D Card Effect
  const handleMouseMove = (e) => {
    if (!heroRef.current) return;

    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setMousePos({ x, y });
  };

  // Magnetic button effect
  const magneticRef = useRef(null);
  const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });

  const handleMagneticMove = (e) => {
    if (!magneticRef.current) return;

    const rect = magneticRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

    if (distance < 100) {
      setMagneticPos({
        x: deltaX * 0.3,
        y: deltaY * 0.3,
      });
      setIsHovering(true);
    } else {
      setMagneticPos({ x: 0, y: 0 });
      setIsHovering(false);
    }
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMagneticMove);
    return () => window.removeEventListener("mousemove", handleMagneticMove);
  }, []);

  // FIXED: Reduced parallax effect and slower fade
  const parallaxY = Math.min(scrollY * 0.3, 200); // Reduced from 0.5 to 0.3
  const opacity = Math.max(1 - scrollY / 1000, 0); // Increased from 500 to 1000
  const scale = Math.max(1 - scrollY / 1500, 0.85); // Slower scaling

  // Floating icons
  const floatingIcons = [
    {
      Icon: Code2,
      delay: 0,
      color: "text-blue-500",
      position: "top-10 left-10",
    },
    {
      Icon: Zap,
      delay: 200,
      color: "text-yellow-500",
      position: "top-20 right-10",
    },
    {
      Icon: Cpu,
      delay: 400,
      color: "text-purple-500",
      position: "bottom-32 left-16",
    },
    {
      Icon: Database,
      delay: 600,
      color: "text-green-500",
      position: "bottom-40 right-16",
    },
  ];

  // Text reveal animation
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden noise-bg pt-20 md:pt-24"
      style={{ opacity }}
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

      {/* Gradient Orbs */}
      <div
        className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full blur-3xl opacity-20 transition-all duration-1000"
        style={{
          animation: "float 8s ease-in-out infinite",
          transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 30}px)`,
        }}
      />

      <div
        className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-r from-pink-400 to-yellow-600 rounded-full blur-3xl opacity-20 transition-all duration-1000"
        style={{
          animation: "float 10s ease-in-out infinite",
          animationDelay: "1s",
          transform: `translate(${-mousePos.x * 50}px, ${-mousePos.y * 30}px)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT: Content */}
          <div style={{ transform: `translateY(${parallaxY}px)` }}>
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-lg border border-gray-200 mb-6 glow transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              <Sparkles className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Now with 100+ API connectors
              </span>
            </div>

            {/* Animated Headline */}
            <div className="mb-6">
              <div className="overflow-visible">
                <h1
                  className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] transition-all duration-700 ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-20"
                  }`}
                  style={{ transitionDelay: "300ms" }}
                >
                  API
                </h1>
              </div>
              <div className="overflow-visible">
                <h1
                  className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] transition-all duration-700 ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-20"
                  }`}
                  style={{ transitionDelay: "400ms" }}
                >
                  integration
                </h1>
              </div>
              <div className="overflow-visible">
                <h1
                  className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] transition-all duration-700 ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-20"
                  }`}
                  style={{ transitionDelay: "500ms" }}
                >
                  that just
                </h1>
              </div>
              <div className="overflow-visible">
                <h1
                  className={`text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 gradient-animate transition-all duration-700 ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-20"
                  }`}
                  style={{ transitionDelay: "600ms" }}
                >
                  works
                </h1>
              </div>
            </div>

            {/* Description */}
            <p
              className={`text-xl text-gray-600 mb-8 leading-relaxed font-light transition-all duration-700 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              Pre-built connectors for Stripe, Swiggy, Google Maps, and 100+
              APIs. Ship features in{" "}
              <span className="font-bold text-black">minutes, not weeks</span>.
            </p>

            {/* CTA Buttons - ALWAYS VISIBLE */}
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${
                visible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: "1000ms" }}
            >
              {/* Magnetic Button */}
              <button
                ref={magneticRef}
                className="magnetic relative px-8 py-4 bg-black text-white font-bold text-base rounded-2xl overflow-hidden group transition-all hover:scale-105 shadow-2xl"
                style={{
                  transform: `translate(${magneticPos.x}px, ${magneticPos.y}px)`,
                }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 transition-transform duration-300 group-hover:translate-x-0 -translate-x-full" />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Start building
                  <ArrowRight
                    className="w-5 h-5 transition-transform duration-200"
                    style={{ transform: `translateX(${isHovering ? 5 : 0}px)` }}
                  />
                </span>
              </button>

              <button className="magnetic px-8 py-4 bg-white text-black font-bold text-base rounded-2xl border-2 border-gray-200 hover:border-gray-300 transition-all shadow-lg hover:scale-105 hover:shadow-2xl">
                View documentation
              </button>
            </div>

            {/* Stats */}
            <div
              className={`flex items-center gap-6 mt-8 text-sm transition-all duration-700 ${
                visible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "1200ms" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-gray-600">5 min setup</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-gray-600">✓ No credit card</span>
              <span className="text-gray-300">|</span>
              <span className="text-gray-600">✓ Free tier</span>
            </div>
          </div>

          {/* RIGHT: 3D Interactive Code Card */}
          <div
            className="relative perspective-1000"
            style={{
              transform: `translateY(${parallaxY}px) perspective(1000px) rotateX(${
                (mousePos.y - 0.5) * -10
              }deg) rotateY(${(mousePos.x - 0.5) * 10}deg) scale(${scale})`,
              transformStyle: "preserve-3d",
              transition: "transform 0.3s ease-out",
            }}
          >
            <div
              className={`card-3d relative bg-white rounded-3xl shadow-2xl border border-gray-200 p-6 glow transition-all duration-700 ${
                visible ? "opacity-100 scale-100" : "opacity-0 scale-80"
              }`}
              style={{
                transformStyle: "preserve-3d",
                transitionDelay: "500ms",
              }}
            >
              {/* Terminal Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500 hover:scale-125 transition-transform cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500 hover:scale-125 transition-transform cursor-pointer" />
                  <div className="w-3 h-3 rounded-full bg-green-500 hover:scale-125 transition-transform cursor-pointer" />
                </div>
                <span className="text-xs font-mono text-gray-500">api.js</span>
              </div>

              {/* Code with Syntax Highlighting */}
              <pre className="text-sm font-mono leading-relaxed overflow-hidden">
                <code>
                  <div
                    className={`transition-all duration-500 ${
                      visible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-5"
                    }`}
                    style={{ transitionDelay: "700ms" }}
                  >
                    <span className="text-purple-600 font-bold">import</span>{" "}
                    <span className="text-gray-800">{"{ Swiggy }"}</span>{" "}
                    <span className="text-purple-600 font-bold">from</span>{" "}
                    <span className="text-green-600">'devapi'</span>
                  </div>
                  <br />
                  <div
                    className={`transition-all duration-500 ${
                      visible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-5"
                    }`}
                    style={{ transitionDelay: "900ms" }}
                  >
                    <span className="text-purple-600 font-bold">const</span>{" "}
                    <span className="text-blue-600">api</span> ={" "}
                    <span className="text-purple-600 font-bold">new</span>{" "}
                    <span className="text-blue-600 font-bold">Swiggy</span>
                    <span className="text-gray-600">()</span>
                  </div>
                  <br />
                  <div
                    className={`text-gray-500 italic transition-all duration-500 ${
                      visible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-5"
                    }`}
                    style={{ transitionDelay: "1100ms" }}
                  >
                    // Get restaurants instantly ⚡
                  </div>
                  <div
                    className={`transition-all duration-500 ${
                      visible
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-5"
                    }`}
                    style={{ transitionDelay: "1300ms" }}
                  >
                    <span className="text-purple-600 font-bold">const</span>{" "}
                    <span className="text-gray-800">data</span> ={" "}
                    <span className="text-purple-600 font-bold">await</span>{" "}
                    <span className="text-blue-600">api</span>
                    <span className="text-gray-600">.getRestaurants()</span>
                  </div>
                </code>
              </pre>

              {/* Success Indicator */}
              <div
                className={`mt-4 p-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-xl flex items-center gap-3 pulse-glow transition-all duration-500 ${
                  visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
                }`}
                style={{ transitionDelay: "1500ms" }}
              >
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <div>
                  <div className="text-sm font-bold text-green-800">
                    Connected successfully
                  </div>
                  <div className="text-xs text-green-600">
                    Response time: 48ms
                  </div>
                </div>
              </div>

              {/* Floating Stats Card */}
              <div
                className={`absolute -right-6 -bottom-6 bg-white rounded-2xl shadow-2xl border border-gray-200 p-4 w-48 transition-all duration-500 ${
                  visible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-5 scale-90"
                }`}
                style={{
                  transform: "translateZ(50px)",
                  transitionDelay: "1700ms",
                }}
              >
                <div className="text-xs text-gray-500 mb-2">
                  API Performance
                </div>
                <div className="flex items-end gap-2 mb-2 h-10">
                  <div
                    className="w-2 bg-blue-500 rounded-full"
                    style={{ height: "60%", animation: "pulse 2s infinite" }}
                  />
                  <div
                    className="w-2 bg-purple-500 rounded-full"
                    style={{
                      height: "80%",
                      animation: "pulse 2s infinite",
                      animationDelay: "0.2s",
                    }}
                  />
                  <div
                    className="w-2 bg-pink-500 rounded-full"
                    style={{
                      height: "90%",
                      animation: "pulse 2s infinite",
                      animationDelay: "0.4s",
                    }}
                  />
                </div>
                <div className="text-2xl font-bold">99.9%</div>
                <div className="text-xs text-gray-500">Uptime SLA</div>
              </div>
            </div>

            {/* Floating Icons */}
            {floatingIcons.map(({ Icon, delay, color, position }, i) => (
              <div
                key={i}
                className={`absolute ${position} float transition-all duration-500 ${
                  visible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                }`}
                style={{
                  animationDelay: `${i * 0.5}s`,
                  transitionDelay: `${1800 + delay}ms`,
                }}
              >
                <div className={`p-3 bg-white rounded-xl shadow-lg ${color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 transition-all duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionDelay: "2000ms" }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-gray-400 font-mono">
            Scroll to explore
          </span>
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex items-start justify-center p-2">
            <div
              className="w-1.5 h-1.5 bg-gray-400 rounded-full"
              style={{ animation: "bounce 1.5s infinite" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
