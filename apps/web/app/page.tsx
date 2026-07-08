'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamic import with NO SSR — critical for avoiding build errors
const VanillaCanvas = dynamic(() => import('../components/three/VanillaCanvas'), {
  ssr: false,
  loading: () => <div className="fixed inset-0 bg-[#0a0a0f] z-0" />
});

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'website',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Scroll animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.story-section').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('http://localhost:3001/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setIsSent(true);
        setFormData({ name: '', email: '', projectType: 'website', message: '' });
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="relative bg-[#0a0a0f] text-white overflow-x-hidden">
      {/* 3D Background — only renders on client, zero SSR */}
      <VanillaCanvas />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0f]/60 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            RuzTechDeveloper
          </div>
          <div className="hidden md:flex gap-8 text-sm text-gray-400">
            <a href="#services" className="hover:text-cyan-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-cyan-400 transition-colors">Process</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="story-section relative z-10 min-h-screen flex items-center justify-center opacity-0 translate-y-10 transition-all duration-1000">
        <div className="text-center px-4 max-w-5xl pt-20">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient">
            RuzTechDeveloper
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            We craft <span className="text-cyan-400">digital experiences</span> that transform ideas into reality
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="#contact" className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-black font-bold rounded-full transition-all hover:scale-105 shadow-lg shadow-cyan-500/25 text-lg">
              Start Your Project
            </a>
            <a href="#services" className="px-8 py-4 border border-white/20 hover:border-cyan-400 rounded-full transition-all hover:bg-white/5 text-lg">
              View Our Work
            </a>
          </div>
          
          {/* Floating device icons */}
          <div className="mt-20 flex justify-center gap-6 flex-wrap">
            {[
              { icon: '💻', label: 'Websites', color: 'from-cyan-400 to-blue-500' },
              { icon: '📱', label: 'Mobile Apps', color: 'from-purple-400 to-pink-500' },
              { icon: '🖥️', label: 'Desktop Apps', color: 'from-yellow-400 to-orange-500' },
              { icon: '🌐', label: 'Web Apps', color: 'from-green-400 to-cyan-500' },
            ].map((item, i) => (
              <div
                key={i}
                className="group w-28 h-28 rounded-2xl bg-gradient-to-br p-[1px] hover:scale-110 transition-all duration-300 cursor-default"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <div className="w-full h-full rounded-2xl bg-[#0a0a0f]/80 backdrop-blur-sm flex flex-col items-center justify-center border border-white/5 group-hover:border-cyan-400/30 transition-colors">
                  <span className="text-4xl mb-2 group-hover:scale-110 transition-transform">{item.icon}</span>
                  <span className="text-xs text-gray-400 group-hover:text-cyan-400 transition-colors">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="story-section relative z-10 min-h-screen flex items-center py-20 opacity-0 translate-y-10 transition-all duration-1000">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">We build cutting-edge digital products for every platform</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: 'Websites', desc: 'Stunning, responsive websites that convert visitors into customers. From landing pages to complex web platforms.', color: 'from-cyan-400 to-blue-500', icon: '💻' },
              { title: 'Web Applications', desc: 'Full-stack web apps with real-time features, databases, and scalable architecture using Next.js, React, and Node.js.', color: 'from-purple-400 to-pink-500', icon: '🌐' },
              { title: 'Mobile Applications', desc: 'Native and cross-platform mobile apps for iOS and Android using React Native and Flutter.', color: 'from-yellow-400 to-orange-500', icon: '📱' },
              { title: 'Desktop Applications', desc: 'Powerful desktop software for Windows, macOS, and Linux using Electron and Tauri.', color: 'from-green-400 to-cyan-500', icon: '🖥️' },
            ].map((service, i) => (
              <div key={i} className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all hover:bg-white/10 hover:-translate-y-2">
                <div className="text-5xl mb-4">{service.icon}</div>
                <div className={`h-1 w-20 bg-gradient-to-r ${service.color} rounded-full mb-6`} />
                <h3 className="text-2xl font-bold mb-4 group-hover:text-cyan-400 transition-colors">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="story-section relative z-10 min-h-screen flex items-center py-20 opacity-0 translate-y-10 transition-all duration-1000">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
            <p className="text-gray-400">Your journey from idea to launch</p>
          </div>
          <div className="space-y-6">
            {[
              { step: '01', title: 'Discovery', desc: 'We dive deep into your vision, goals, and requirements. Understanding your business is our first priority.' },
              { step: '02', title: 'Design', desc: 'We create stunning prototypes and user experiences that align with your brand and delight your users.' },
              { step: '03', title: 'Development', desc: 'We build with cutting-edge technology, clean code, and best practices for performance and scalability.' },
              { step: '04', title: 'Launch & Support', desc: 'We deploy, monitor, and provide ongoing support to ensure your product succeeds in the real world.' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-6 p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/5 hover:border-cyan-400/30 transition-all group">
                <div className="text-5xl font-bold text-cyan-400/30 group-hover:text-cyan-400/60 transition-colors shrink-0">{item.step}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="story-section relative z-10 min-h-screen flex items-center py-20 opacity-0 translate-y-10 transition-all duration-1000">
        <div className="max-w-2xl mx-auto px-4 w-full">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Start Your Project</h2>
            <p className="text-gray-400">Tell us about your vision and we'll bring it to life</p>
          </div>
          
          {isSent ? (
            <div className="text-center p-12 rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-400/30">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-gray-400">We'll get back to you within 24 hours.</p>
              <button 
                onClick={() => setIsSent(false)}
                className="mt-6 px-6 py-2 border border-white/20 rounded-full hover:border-cyan-400 transition-colors"
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors text-white placeholder-gray-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                  className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors text-white placeholder-gray-500"
                />
              </div>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({...formData, projectType: e.target.value})}
                className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors text-white"
              >
                <option value="website" className="bg-[#0a0a0f]">Website</option>
                <option value="webapp" className="bg-[#0a0a0f]">Web Application</option>
                <option value="mobile" className="bg-[#0a0a0f]">Mobile App</option>
                <option value="desktop" className="bg-[#0a0a0f]">Desktop App</option>
              </select>
              <textarea
                placeholder="Tell us about your project, timeline, and budget..."
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                required
                rows={5}
                className="w-full px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors text-white placeholder-gray-500 resize-none"
              />
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-black font-bold rounded-xl hover:scale-[1.02] transition-transform disabled:opacity-50 text-lg"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 text-center text-gray-500 border-t border-white/10">
        <p>© 2026 RuzTechDeveloper. All rights reserved.</p>
        <p className="text-sm mt-2">Crafting digital excellence</p>
      </footer>
    </main>
  );
}