import React, { useState, useRef, useEffect } from 'react';
import { Code2, Twitter, Github, Linkedin, Youtube, Mail, ArrowRight, Heart, Sparkles } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const footerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Mouse parallax
  const handleMouseMove = (e) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left - rect.width / 2) / rect.width,
      y: (e.clientY - rect.top - rect.height / 2) / rect.height
    });
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setIsSubscribed(false);
      }, 3000);
    }
  };

  const footerSections = {
    Product: [
      { name: 'Features', href: '#features' },
      { name: 'Integrations', href: '#integrations' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'Changelog', href: '#' },
      { name: 'Roadmap', href: '#' },
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Guides', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Community', href: '#' },
    ],
    Company: [
      { name: 'About', href: '#' },
      { name: 'Careers', href: '#' },
      { name: 'Contact', href: '#' },
      { name: 'Partners', href: '#' },
      { name: 'Press Kit', href: '#' },
    ],
    Legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Security', href: '#' },
      { name: 'Compliance', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-blue-400' },
    { icon: Github, href: '#', label: 'GitHub', color: 'hover:text-gray-900' },
    { icon: Linkedin, href: '#', label: 'LinkedIn', color: 'hover:text-blue-600' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-red-600' },
  ];

  return (
    <footer 
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-gradient-to-b from-gray-50 to-white border-t border-gray-200 overflow-hidden"
    >
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] opacity-50" />
      
      {/* Gradient Orbs */}
      <div 
        className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-600/10 rounded-full blur-3xl"
        style={{
          transform: `translate3d(${mousePos.x * 30}px, ${mousePos.y * 30}px, 0)`,
          transition: 'transform 0.5s ease-out'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
            {/* Brand Column - Takes more space */}
            <div 
              className="lg:col-span-4"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Code2 className="w-6 h-6 text-white relative z-10" />
                </div>
                <span className="text-3xl font-black">DevAPI</span>
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">
                The fastest way to integrate any API. Built by developers, for developers. 
                Trusted by 50,000+ teams worldwide.
              </p>

              {/* Newsletter Signup */}
              <div className="mb-6">
                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Subscribe to our newsletter
                </p>
                <form onSubmit={handleSubscribe} className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all text-sm"
                    disabled={isSubscribed}
                  />
                  <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center hover:scale-110 transition-transform disabled:opacity-50"
                    disabled={isSubscribed}
                  >
                    {isSubscribed ? (
                      <Sparkles className="w-4 h-4 text-white" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-white" />
                    )}
                  </button>
                </form>
                {isSubscribed && (
                  <p className="text-xs text-green-600 font-semibold mt-2 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Thanks for subscribing!
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-3">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className={`w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-600 ${social.color} transition-all hover:scale-110 hover:shadow-lg group`}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Links Grid */}
            <div 
              className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8"
              style={{
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                opacity: isVisible ? 1 : 0,
                transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s'
              }}
            >
              {Object.entries(footerSections).map(([category, links], categoryIndex) => (
                <div key={category}>
                  <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">
                    {category}
                  </h3>
                  <ul className="space-y-3">
                    {links.map((link, linkIndex) => (
                      <li 
                        key={linkIndex}
                        style={{
                          transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                          opacity: isVisible ? 1 : 0,
                          transition: `all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) ${0.3 + categoryIndex * 0.05 + linkIndex * 0.02}s`
                        }}
                      >
                        <a
                          href={link.href}
                          className="text-sm text-gray-600 hover:text-black transition-colors relative group inline-block"
                        >
                          {link.name}
                          <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Divider with Gradient */}
          <div className="relative h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent mb-8" />

          {/* Bottom Bar */}
          <div 
            className="flex flex-col md:flex-row items-center justify-between gap-6"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
              opacity: isVisible ? 1 : 0,
              transition: 'all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1) 0.6s'
            }}
          >
            {/* Copyright */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <span>© 2025 DevAPI.</span>
              <span>Built with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500 animate-pulse" />
              <span>by Kaushik Sharma</span>
            </div>

            {/* Status Badge */}
            <div className="flex items-center gap-4">
              <a 
                href="#" 
                className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-bold hover:bg-green-200 transition-colors group"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span>All Systems Operational</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </a>

              {/* Language Selector */}
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold hover:bg-gray-200 transition-colors">
                🌍 English
              </button>
            </div>
          </div>
        </div>

        {/* Easter Egg - Animated Wave */}
        <div className="absolute bottom-0 left-0 right-0 h-1 overflow-hidden">
          <div 
            className="h-full w-[200%] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
            style={{
              animation: 'wave 8s linear infinite',
            }}
          />
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </footer>
  );
}
