'use client';

import { motion } from 'framer-motion';
import { Monitor, Smartphone, Globe, AppWindow, ArrowRight } from 'lucide-react';

const services = [
  {
    id: 'websites',
    title: 'Websites',
    description: 'Stunning, responsive websites that captivate and convert visitors into customers.',
    icon: Globe,
    color: '#00f0ff',
    features: ['Custom Design', 'SEO Optimized', 'CMS Integration', 'Lightning Fast'],
  },
  {
    id: 'webapps',
    title: 'Web Apps',
    description: 'Full-stack web applications built with cutting-edge technologies for scalability.',
    icon: AppWindow,
    color: '#b829dd',
    features: ['React/Next.js', 'Node.js Backend', 'Database Design', 'Cloud Hosting'],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS and Android.',
    icon: Smartphone,
    color: '#ffd700',
    features: ['React Native', 'Flutter', 'App Store Deploy', 'Push Notifications'],
  },
  {
    id: 'desktop',
    title: 'Desktop Apps',
    description: 'Powerful desktop applications using Electron and modern frameworks.',
    icon: Monitor,
    color: '#ff6b6b',
    features: ['Electron', 'Cross-Platform', 'Native APIs', 'Auto Updates'],
  },
];

export default function Services3D() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          We Transform{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Ideas Into Reality
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          From concept to launch, we deliver exceptional digital products across every platform
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            className="group relative bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all"
          >
            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{
                background: `radial-gradient(600px circle at center, ${service.color}15, transparent 40%)`,
              }}
            />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: `${service.color}20` }}
              >
                <service.icon className="w-8 h-8" style={{ color: service.color }} />
              </div>

              <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>

              <div className="space-y-2 mb-8">
                {service.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm text-gray-500">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: service.color }} />
                    {feature}
                  </div>
                ))}
              </div>

              <button className="flex items-center gap-2 text-sm font-medium"
                style={{ color: service.color }}
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-8 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity"
              style={{ background: service.color }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}