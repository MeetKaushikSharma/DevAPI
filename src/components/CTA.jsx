import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles, Zap, Shield, Code2, Rocket } from 'lucide-react';

export default function CTA() {
  const sectionRef = useRef(null);
  const buttonRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [buttonPos, setButtonPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [particles, setParticles] = useState([]);
  const [isVisible, setIsVisible] = useState(false);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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
      y: (e.clientY - rect.top - rect.height / 2) / rect.height
    });
  };

  // Magnetic button effect
  const handleButtonMouseMove = (e) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    
    if (distance < 150) {
      setButtonPos({
        x: deltaX * 0.4,
        y: deltaY * 0.4
      });
      setIsHovering(true);
    } else {
      setButtonPos({ x: 0, y: 0 });
      setIsHovering(false);
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleButtonMouseMove);
    return () => window.removeEventListener('mousemove', handleButtonMouseMove);
  }, []);

  const features = [
    { icon: Zap, text: "5 min setup" },
    { icon: Shield, text: "Enterprise security" },
    { icon: Code2, text: "Type-safe SDK" }
  ];

  return (
    <section 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative py-32 px-6 overflow-hidden bg-gradient-to-b from-white to-gray-50"
      id="cta"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]" />
      
      {/* Massive Gradient Orbs */}
      <div 
        className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-r from-blue-500/20 to-purple-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate3d(${mousePos.x * 100}px, ${mousePos.y * 100}px, 0) scale(${1 + mousePos.y * 0.2})`,
          transition: 'transform 0.5s ease-out'
        }}
      />
      <div 
        className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-r from-pink-500/20 to-yellow-600/20 rounded-full blur-3xl"
        style={{
          transform: `translate3d(${-mousePos.x * 100}px, ${-mousePos.y * 100}px, 0) scale(${1 - mousePos.y * 0.2})`,
          transition: 'transform 0.5s ease-out'
        }}
      />

      {/* Floating Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-r from-blue-400 to-purple-600 opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            filter: 'blur(1px)'
          }}
        />
      ))}

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main CTA Container - 3D Perspective */}
        <div 
          className="relative"
          style={{
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(80px) scale(0.9)',
            opacity: isVisible ? 1 : 0,
            transition: 'all 1s cubic-bezier(0.34, 1.56, 0.64, 1)',
            perspective: '1000px',
            transformStyle: 'preserve-3d'
          }}
        >
          {/* 3D Floating Card */}
          <div 
            className="relative bg-white rounded-[3rem] shadow-2xl border border-gray-200/50 overflow-hidden"
            style={{
              transform: `
                perspective(1500px)
                rotateX(${mousePos.y * -5}deg)
                rotateY(${mousePos.x * 5}deg)
                translateZ(${isHovering ? 30 : 0}px)
              `,
              transition: 'transform 0.3s ease-out',
              transformStyle: 'preserve-3d'
            }}
          >
            {/* Animated Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div 
                className="absolute inset-0"
                style={{
                  backgroundImage: `radial-gradient(circle at 25% 25%, blue 2px, transparent 2px),
                                   radial-gradient(circle at 75% 75%, purple 2px, transparent 2px)`,
                  backgroundSize: '50px 50px',
                  animation: 'moveBackground 20s linear infinite'
                }}
              />
            </div>

            {/* Gradient Glow Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Content */}
            <div className="relative z-10 p-12 md:p-16 text-center">
              {/* Animated Badge */}
              <div 
                className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full text-white text-sm font-bold mb-8 shadow-lg"
                style={{
                  animation: 'pulse 3s ease-in-out infinite',
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(-20px) scale(0.8)',
                  opacity: isVisible ? 1 : 0,
                  transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s'
                }}
              >
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '3s' }} />
                <span>LIMITED TIME: First 1000 users get Pro free</span>
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
              </div>

              {/* Headline with Gradient */}
              <h2 
                className="text-5xl md:text-7xl font-black mb-6 leading-tight"
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  opacity: isVisible ? 1 : 0,
                  transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s'
                }}
              >
                Start building in{' '}
                <span className="relative inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 animate-gradient">
                    5 minutes
                  </span>
                  {/* Underline Animation */}
                  <span 
                    className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"
                    style={{
                      animation: 'expandWidth 1.5s ease-out 0.8s forwards',
                      width: isVisible ? '100%' : '0%'
                    }}
                  />
                </span>
              </h2>

              {/* Subheadline */}
              <p 
                className="text-xl md:text-2xl text-gray-600 mb-10 max-w-3xl mx-auto"
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  opacity: isVisible ? 1 : 0,
                  transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.4s'
                }}
              >
                Join 50,000+ developers who've eliminated weeks of integration work.
                <br />
                <span className="font-bold text-gray-900">No credit card required.</span>
              </p>

              {/* Mega Magnetic Button */}
              <div 
                className="flex flex-col items-center gap-6 mb-10"
                style={{
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.9)',
                  opacity: isVisible ? 1 : 0,
                  transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.5s'
                }}
              >
                <button
                  ref={buttonRef}
                  data-cursor-text="CLICK"
                  className="magnetic group relative px-12 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-xl font-black rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    transform: `translate(${buttonPos.x}px, ${buttonPos.y}px) scale(${isHovering ? 1.15 : 1})`,
                    transition: 'transform 0.2s ease-out, box-shadow 0.3s ease',
                    boxShadow: isHovering 
                      ? '0 30px 80px rgba(99, 102, 241, 0.6), 0 0 100px rgba(168, 85, 247, 0.4)' 
                      : '0 20px 60px rgba(99, 102, 241, 0.4)',
                    backgroundSize: '200% 200%',
                    animation: 'gradientShift 3s ease infinite'
                  }}
                >
                  {/* Shine Effect */}
                  <div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    style={{
                      transform: 'translateX(-100%)',
                      animation: 'shine 2s ease-in-out infinite'
                    }}
                  />

                  {/* Ripple Effect on Hover */}
                  {isHovering && (
                    <div 
                      className="absolute inset-0 rounded-2xl"
                      style={{
                        animation: 'ripple 1s ease-out infinite',
                        border: '2px solid rgba(255, 255, 255, 0.5)'
                      }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-3">
                    <Rocket className={`w-6 h-6 transition-transform duration-300 ${isHovering ? 'rotate-45 translate-x-1 -translate-y-1' : ''}`} />
                    Get Started Free
                    <ArrowRight className={`w-6 h-6 transition-transform duration-300 ${isHovering ? 'translate-x-2' : ''}`} />
                  </span>
                </button>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600">
                  {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                      <div 
                        key={index}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full"
                        style={{
                          transform: isVisible ? 'scale(1)' : 'scale(0)',
                          opacity: isVisible ? 1 : 0,
                          transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.6 + index * 0.1}s`
                        }}
                      >
                        <Icon className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold">{feature.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Social Proof Counter - Animated Numbers */}
              <div 
                className="flex flex-wrap items-center justify-center gap-8 text-center"
                style={{
                  transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                  opacity: isVisible ? 1 : 0,
                  transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.7s'
                }}
              >
                <div className="relative group">
                  <div className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    50,000+
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">Developers</div>
                  <div className="absolute -inset-2 bg-blue-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </div>
                
                <div className="relative group">
                  <div className="text-3xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    10M+
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">API Calls/Day</div>
                  <div className="absolute -inset-2 bg-purple-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </div>
                
                <div className="relative group">
                  <div className="text-3xl font-black bg-gradient-to-r from-pink-600 to-orange-600 bg-clip-text text-transparent">
                    99.9%
                  </div>
                  <div className="text-sm text-gray-600 font-semibold">Uptime SLA</div>
                  <div className="absolute -inset-2 bg-pink-500/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
                </div>
              </div>
            </div>

            {/* Bottom Gradient Border */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600" />
          </div>

          {/* Floating 3D Icons Around Button */}
          {isVisible && [
            { Icon: Zap, position: '-left-12 top-1/4', delay: '0s', color: 'text-yellow-500' },
            { Icon: Shield, position: '-right-12 top-1/3', delay: '0.5s', color: 'text-blue-500' },
            { Icon: Code2, position: 'left-1/4 -bottom-8', delay: '1s', color: 'text-purple-500' },
            { Icon: Sparkles, position: 'right-1/4 -top-8', delay: '1.5s', color: 'text-pink-500' }
          ].map((item, index) => {
            const Icon = item.Icon;
            return (
              <div
                key={index}
                className={`hidden lg:block absolute ${item.position} ${item.color}`}
                style={{
                  animation: `float 3s ease-in-out infinite`,
                  animationDelay: item.delay,
                  transform: 'translateZ(50px)',
                  filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.1))'
                }}
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-2xl flex items-center justify-center border border-gray-200">
                  <Icon className="w-8 h-8" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateZ(50px) rotate(0deg); }
          50% { transform: translateY(-20px) translateZ(80px) rotate(5deg); }
        }

        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }

        @keyframes shine {
          to { transform: translateX(200%); }
        }

        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        @keyframes expandWidth {
          from { width: 0%; }
          to { width: 100%; }
        }

        @keyframes moveBackground {
          to { transform: translate(50px, 50px); }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradientShift 3s ease infinite;
        }
      `}</style>
    </section>
  );
}
