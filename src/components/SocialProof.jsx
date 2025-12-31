import React, { useEffect, useRef, useState } from "react";
import { Star, TrendingUp, Users, Globe, Award } from "lucide-react";

export default function SocialProof() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);

  // Companies data
  const companies = [
    {
      name: "Stripe",
      logo: "https://cdn.worldvectorlogo.com/logos/stripe-4.svg",
    },
    {
      name: "Google",
      logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
    },
    {
      name: "Amazon",
      logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    },
    {
      name: "Meta",
      logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
    },
    {
      name: "Microsoft",
      logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    },
    {
      name: "Netflix",
      logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    },
    {
      name: "Shopify",
      logo: "https://cdn.worldvectorlogo.com/logos/shopify.svg",
    },
    {
      name: "Uber",
      logo: "https://upload.wikimedia.org/wikipedia/commons/5/58/Uber_logo_2018.svg",
    },
  ];

  // Stats data
  const stats = [
    { value: "10M+", label: "API Calls/Day", icon: TrendingUp },
    { value: "50K+", label: "Developers", icon: Users },
    { value: "150+", label: "Countries", icon: Globe },
    { value: "99.9%", label: "Uptime SLA", icon: Award },
  ];

  // Testimonials with 3D flip
  const testimonials = [
    {
      quote:
        "DevAPI reduced our integration time from weeks to hours. The type-safe SDK caught bugs before they hit production.",
      author: "Sarah Chen",
      role: "Lead Engineer",
      company: "Stripe",
      avatar: "SC",
      rating: 5,
    },
    {
      quote:
        "We integrated 12 APIs in a single sprint. The monitoring dashboard saved us from a critical outage last week.",
      author: "Marcus Johnson",
      role: "CTO",
      company: "Uber",
      avatar: "MJ",
      rating: 5,
    },
    {
      quote:
        "The auto-retry and caching features reduced our API costs by 70%. Best investment we made this year.",
      author: "Priya Sharma",
      role: "VP Engineering",
      company: "Shopify",
      avatar: "PS",
      rating: 5,
    },
  ];

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Mouse parallax
  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height,
    });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 bg-gradient-to-b from-white via-blue-50/30 to-white overflow-hidden"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />

      {/* 3D Floating Orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate3d(${mousePos.x * 60}px, ${
            mousePos.y * 60
          }px, 0) scale(${1 + mousePos.y * 0.1})`,
          transition: "transform 0.5s ease-out",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-400/20 to-yellow-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate3d(${-mousePos.x * 60}px, ${
            -mousePos.y * 60
          }px, 0) scale(${1 - mousePos.y * 0.1})`,
          transition: "transform 0.5s ease-out",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="text-center mb-20"
          style={{
            transform: isVisible
              ? "translateY(0) scale(1)"
              : "translateY(50px) scale(0.9)",
            opacity: isVisible ? 1 : 0,
            transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200/50 mb-6">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              TRUSTED BY THE BEST
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            Join{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              50,000+ developers
            </span>
            <br />
            shipping faster
          </h2>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From startups to Fortune 500s, teams trust DevAPI to power their
            integrations
          </p>
        </div>

        {/* Animated Stats - 3D Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative"
                style={{
                  transform: isVisible
                    ? "translateY(0) rotateX(0deg)"
                    : "translateY(40px) rotateX(-20deg)",
                  opacity: isVisible ? 1 : 0,
                  transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                    index * 100
                  }ms`,
                  transformStyle: "preserve-3d",
                  perspective: "1000px",
                }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className="relative bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 hover:shadow-2xl transition-all duration-500"
                  style={{
                    transform:
                      hoveredCard === index
                        ? "translateZ(20px) rotateY(5deg)"
                        : "translateZ(0px) rotateY(0deg)",
                    transition: "transform 0.3s ease-out",
                  }}
                >
                  {/* Gradient Background on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Content */}
                  <div className="relative z-10 text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-4xl font-black mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 font-semibold">
                      {stat.label}
                    </div>
                  </div>

                  {/* Animated Border */}
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background:
                        "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #ec4899, #3b82f6)",
                      padding: "2px",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "exclude",
                      WebkitMaskComposite: "xor",
                      animation: "spin 8s linear infinite",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Infinite Marquee - Company Logos */}
        <div className="mb-20">
          <div className="relative overflow-hidden py-8">
            {/* Top Row - Left to Right */}
            <div className="flex gap-12 mb-8 animate-marquee whitespace-nowrap">
              {[...companies, ...companies].map((company, index) => (
                <div
                  key={`top-${index}`}
                  className="flex-shrink-0 bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-2xl transition-all duration-300 group"
                  style={{
                    minWidth: "200px",
                    transform: "translateZ(0)",
                    animation: `float ${3 + (index % 3)}s ease-in-out infinite`,
                  }}
                >
                  <div className="h-12 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML = `<span class="text-2xl font-black text-gray-400">${company.name}</span>`;
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Row - Right to Left */}
            <div className="flex gap-12 animate-marquee-reverse whitespace-nowrap">
              {[...companies, ...companies].reverse().map((company, index) => (
                <div
                  key={`bottom-${index}`}
                  className="flex-shrink-0 bg-white rounded-2xl p-8 shadow-lg border border-gray-200/50 hover:shadow-2xl transition-all duration-300 group"
                  style={{
                    minWidth: "200px",
                    transform: "translateZ(0)",
                    animation: `float ${3 + (index % 3)}s ease-in-out infinite`,
                    animationDelay: `${(index % 3) * 0.5}s`,
                  }}
                >
                  <div className="h-12 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300">
                    <img
                      src={company.logo}
                      alt={company.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.innerHTML = `<span class="text-2xl font-black text-gray-400">${company.name}</span>`;
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Gradient Masks */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />
          </div>
        </div>

        {/* 3D Flip Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative h-80 perspective-1000"
              style={{
                transform: isVisible ? "translateY(0)" : "translateY(60px)",
                opacity: isVisible ? 1 : 0,
                transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${
                  index * 150
                }ms`,
              }}
            >
              <div className="relative w-full h-full group preserve-3d transition-transform duration-700 hover:rotate-y-180">
                {/* Front Side */}
                <div className="absolute inset-0 backface-hidden bg-white rounded-3xl p-8 shadow-2xl border border-gray-200/50">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">
                        {testimonial.author}
                      </div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role} at {testimonial.company}
                      </div>
                    </div>
                  </div>

                  {/* Hover Instruction */}
                  <div className="absolute bottom-4 right-4 text-xs text-gray-400 group-hover:text-gray-600 transition-colors">
                    Hover to flip →
                  </div>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 shadow-2xl text-white flex flex-col justify-center items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-lg flex items-center justify-center mb-4">
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Verified Customer</h3>
                  <p className="text-white/90 mb-4">
                    Rated 5/5 stars on G2 & Capterra
                  </p>
                  <div className="text-sm text-white/80">
                    Joined {2020 + index} • 1000+ API calls/day
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        
        @keyframes marquee-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateZ(0); }
          50% { transform: translateY(-10px) translateZ(20px); }
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        
        .animate-marquee-reverse {
          animation: marquee-reverse 40s linear infinite;
        }

        .perspective-1000 {
          perspective: 1000px;
        }

        .preserve-3d {
          transform-style: preserve-3d;
        }

        .backface-hidden {
          backface-visibility: hidden;
        }

        .rotate-y-180 {
          transform: rotateY(180deg);
        }

        .group:hover .rotate-y-180 {
          transform: rotateY(0deg);
        }
      `}</style>
    </section>
  );
}
