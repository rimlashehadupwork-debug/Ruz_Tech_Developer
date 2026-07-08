'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Check, Loader2, Monitor, Smartphone, Globe, AppWindow } from 'lucide-react';

const projectTypes = [
  { id: 'website', label: 'Website', icon: Globe, color: '#00f0ff' },
  { id: 'webapp', label: 'Web App', icon: AppWindow, color: '#b829dd' },
  { id: 'mobile', label: 'Mobile App', icon: Smartphone, color: '#ffd700' },
  { id: 'desktop', label: 'Desktop App', icon: Monitor, color: '#ff6b6b' },
];

const budgetRanges = ['5k-10k', '10k-25k', '25k-50k', '50k+'];

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    message: '',
    timeline: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [step, setStep] = useState(1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        setIsSuccess(true);
      }
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-20"
      >
        <div className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
          <Check className="w-12 h-12 text-black" />
        </div>
        <h2 className="text-4xl font-bold mb-4">Project Received!</h2>
        <p className="text-gray-400 text-lg">We'll review your inquiry and get back to you within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/10"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
          Start Your <span className="text-cyan-400">Project</span>
        </h2>
        <p className="text-gray-400 text-center mb-12">Tell us about your vision and we'll bring it to life</p>

        <div className="flex justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all ${
                step >= s ? 'bg-cyan-400 text-black' : 'bg-white/10 text-gray-500'
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-4">What do you need?</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {projectTypes.map((type) => (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setFormData({ ...formData, projectType: type.id })}
                        className={`p-6 rounded-2xl border-2 transition-all ${
                          formData.projectType === type.id
                            ? 'border-cyan-400 bg-cyan-400/10'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <type.icon className="w-8 h-8 mx-auto mb-3" style={{ color: type.color }} />
                        <span className="text-sm font-medium">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-4">Budget Range</label>
                  <div className="flex flex-wrap gap-3">
                    {budgetRanges.map((range) => (
                      <button
                        key={range}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: range })}
                        className={`px-6 py-3 rounded-full border-2 transition-all ${
                          formData.budget === range
                            ? 'border-purple-500 bg-purple-500/10 text-purple-400'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        ${range}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Timeline (Optional)</label>
                  <input
                    type="text"
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors"
                    placeholder="e.g., 3 months, ASAP, Q4 2026"
                  />
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <label className="block text-sm font-medium text-gray-400 mb-2">Project Details</label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-cyan-400 focus:outline-none transition-colors h-40 resize-none"
                  placeholder="Describe your project, goals, and any specific requirements..."
                  required
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-between pt-6">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 border border-white/20 rounded-full hover:border-white/40 transition-colors"
              >
                Back
              </button>
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="ml-auto px-8 py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-full hover:scale-105 transition-transform"
              >
                Next Step
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="ml-auto px-8 py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Project
                    <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      </motion.div>
    </div>
  );
}