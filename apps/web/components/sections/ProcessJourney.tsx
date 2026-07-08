'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Palette, Code, Rocket } from 'lucide-react';

const processSteps = [
  {
    id: 'discovery',
    title: 'Discovery',
    subtitle: 'Understanding Your Vision',
    description: 'We dive deep into your goals, target audience, and market position to define the perfect strategy.',
    icon: Lightbulb,
    color: '#00f0ff',
    details: [
      'Stakeholder interviews',
      'Market research',
      'Technical audit',
      'Goal definition',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    subtitle: 'Crafting the Experience',
    description: 'Our designers create stunning wireframes and prototypes that bring your vision to life.',
    icon: Palette,
    color: '#b829dd',
    details: [
      'UI/UX design',
      'Interactive prototypes',
      'Design systems',
      'User testing',
    ],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Building the Future',
    description: 'Our engineers write clean, scalable code using the latest technologies and best practices.',
    icon: Code,
    color: '#ffd700',
    details: [
      'Frontend development',
      'Backend architecture',
      'API integration',
      'Quality assurance',
    ],
  },
  {
    id: 'launch',
    title: 'Launch',
    subtitle: 'Going Live',
    description: 'We deploy your product with confidence, ensuring a smooth transition to production.',
    icon: Rocket,
    color: '#ff6b6b',
    details: [
      'Cloud deployment',
      'Performance optimization',
      'Monitoring setup',
      'Post-launch support',
    ],
  },
];

export default function ProcessJourney() {
  return (
    <div className="max-w-7xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center mb-20"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Your Journey{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            With Us
          </span>
        </h2>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          A proven process that takes your project from concept to launch with clarity and precision
        </p>
      </motion.div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-500 to-orange-500 transform -translate-y-1/2" />

        <div className="grid lg:grid-cols-4 gap-8">
          {processSteps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="relative group"
            >
              <div className="hidden lg:flex absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full items-center justify-center text-sm font-bold z-10"
                style={{ background: step.color, color: '#000' }}
              >
                {index + 1}
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 hover:border-white/30 transition-all h-full">
                <div className="flex items-center gap-3 mb-6 lg:hidden">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: step.color, color: '#000' }}
                  >
                    {index + 1}
                  </div>
                  <div className="h-0.5 flex-1 rounded-full" style={{ background: step.color }} />
                </div>

                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                  style={{ background: `${step.color}20` }}
                >
                  <step.icon className="w-7 h-7" style={{ color: step.color }} />
                </div>

                <h3 className="text-2xl font-bold mb-1">{step.title}</h3>
                <p className="text-sm text-cyan-400 mb-4">{step.subtitle}</p>
                <p className="text-gray-400 text-sm mb-6">{step.description}</p>

                <div className="space-y-2">
                  {step.details.map((detail) => (
                    <div key={detail} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: step.color }} />
                      {detail}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}