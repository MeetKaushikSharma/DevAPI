import React, { useEffect, useRef, useState } from 'react';
import { Zap, Shield, Code2, Gauge, Lock, Sparkles, Globe, Database, GitBranch } from 'lucide-react';

export default function Features() {
  const sectionRef = useRef(null);
  const [visibleCards, setVisibleCards] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Connect to any API in under 5 minutes. Pre-configured SDKs handle authentication, rate limiting, and retries automatically.",
      color: "from-yellow-400 to-orange-500",
      gradient: "from-yellow-50 to-orange-50",
      delay: 0
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade encryption, SOC 2 compliant, and GDPR ready. Your API keys are encrypted at rest and in transit.",
      color: "from-blue-400 to-cyan-500",
      gradient: "from-blue-50 to-cyan-50",
      delay: 100
    },
    {
      icon: Code2,
      title: "Type-Safe SDKs",
      description: "Full TypeScript support with intelligent autocomplete. Catch errors at compile-time, not runtime.",
      color: "from-purple-400 to-pink-500",
      gradient: "from-purple-50 to-pink-50",
      delay: 200
    },
    {
      icon: Gauge,
      title: "Real-Time Monitoring",
      description: "Track API performance, errors, and usage in real-time. Get alerts before your users notice issues.",
      color: "from-green-400 to-emerald-500",
      gradient: "from-green-50 to-emerald-50",
      delay: 300
    },
    {
      icon: Database,
      title: "Smart Caching",
      description: "Automatic response caching reduces API calls by 80%. Configure TTL per endpoint with zero code changes.",
      color: "from-indigo-400 to-blue-500",
      gradient: "from-indigo-50 to-blue-50",
      delay: 400
    },
    {
      icon: GitBranch,
      title: "Version Control",
      description: "Test API changes safely with built-in versioning. Roll back instantly if something breaks.",
      color: "from-rose-400 to-red-500",
      gradient: "from-rose-50 to-red-50",
      delay: 500
    }
  ];

  // Intersection Observer for scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index'));
            setVisibleCards((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-50px' }
    );

    const cards = sectionRef.current?.querySelectorAll('.feature-card');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  // Mouse move for parallax effect
  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height
    });
  };

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
      id="features"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      
      {/* Animated Gradient Orbs */}
      <div 
        className="absolute top-20 left-20 w-[500px] h-[500px] bg-gradient-to-r from-blue-400/20 to-purple-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)`,
          transition: 'transform 0.5s ease-out'
        }}
      />
      <div 
        className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-gradient-to-r from-pink-400/20 to-yellow-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate(${-mousePos.x * 50}px, ${-mousePos.y * 50}px)`,
          transition: 'transform 0.5s ease-out'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-200/50 mb-6">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              POWERFUL FEATURES
            </span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6 leading-tight">
            Everything you need to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
              build faster
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stop wasting time reading docs. Start shipping features. DevAPI handles the complexity 
            so you can focus on what matters.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={index}
                data-index={index}
                className="feature-card group"
                style={{
                  transform: isVisible 
                    ? 'translateY(0) rotateX(0deg) scale(1)' 
                    : 'translateY(60px) rotateX(-15deg) scale(0.9)',
                  opacity: isVisible ? 1 : 0,
                  transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) ${feature.delay}ms`,
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <div 
                  className="relative h-full bg-white rounded-3xl p-8 shadow-lg border border-gray-200/50 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width;
                    const y = (e.clientY - rect.top) / rect.height;
                    
                    e.currentTarget.style.transform = `
                      perspective(1000px)
                      rotateX(${(y - 0.5) * -10}deg)
                      rotateY(${(x - 0.5) * 10}deg)
                      translateZ(10px)
                    `;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = `
                      perspective(1000px)
                      rotateX(0deg)
                      rotateY(0deg)
                      translateZ(0px)
                    `;
                  }}
                  style={{
                    transition: 'transform 0.2s ease-out, box-shadow 0.3s ease'
                  }}
                >
                  {/* Gradient Background on Hover */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  {/* Animated Border Gradient */}
                  <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div 
                      className={`absolute inset-[-2px] rounded-3xl bg-gradient-to-r ${feature.color} opacity-20 blur-sm`}
                      style={{
                        animation: 'spin 8s linear infinite',
                        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        maskComposite: 'exclude'
                      }}
                    />
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon Container */}
                    <div 
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                      style={{
                        transformStyle: 'preserve-3d',
                        transform: isVisible ? 'translateZ(30px)' : 'translateZ(0px)'
                      }}
                    >
                      <Icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                      
                      {/* Icon Glow */}
                      <div 
                        className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500`}
                      />
                    </div>

                    {/* Text Content */}
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-gray-900 group-hover:to-gray-700 transition-all duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {feature.description}
                    </p>

                    {/* Hover Arrow */}
                    <div className="mt-6 flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-0 group-hover:translate-x-2">
                      Learn more
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>

                  {/* Floating Particles */}
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-blue-400 opacity-0 group-hover:opacity-100 group-hover:animate-ping" />
                  <div className="absolute bottom-8 left-8 w-1.5 h-1.5 rounded-full bg-purple-400 opacity-0 group-hover:opacity-100 animate-pulse" style={{ animationDelay: '0.2s' }} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-gray-600 mb-6">
            And 50+ more features to help you ship faster
          </p>
          <button className="magnetic px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-2xl hover:scale-105 transition-all duration-300">
            See all features
          </button>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
