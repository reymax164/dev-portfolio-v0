import React, { useState } from 'react';
import { homeData } from '../../data/portfolioData';
import { Mail, Send, MapPin, CheckCircle2 } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission success
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-shell relative overflow-hidden bg-emerald-950 text-white">
      <div className="pointer-events-none absolute -right-20 -top-28 size-96 rounded-full border border-emerald-700/40" />
      <div className="pointer-events-none absolute right-10 -top-10 size-64 rounded-full border border-emerald-700/40" />
      <div className="site-container relative">
        
        {/* Section Header */}
        <div className="section-header" data-reveal>
          <div className="section-kicker text-emerald-300">
            <Mail className="w-3.5 h-3.5" />
            Start a conversation
          </div>
          
          <h2 className="section-title max-w-3xl text-white">
            Have an idea? <span className="section-title--serif text-emerald-300">Let's talk.</span>
          </h2>

          <p className="section-copy text-emerald-100/70">
            I'm open to OJT roles, collaborative projects, and conversations about building better software.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          
          {/* Contact Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-6 rounded-[2rem] border border-white/10 bg-white/8 p-8 shadow-2xl shadow-black/10 backdrop-blur-sm" data-reveal>
              <h3 className="text-xl font-bold text-white">Contact Information</h3>
              
              <div className="space-y-5 text-sm text-emerald-50/70">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <a href={`mailto:reyesmaxine164@gmail.com`} className="transition-colors hover:text-emerald-300">
                      reyesmaxine164@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Location</p>
                    <p>Batangas, Philippines</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-200/50">Social Profiles</p>
                <div className="flex items-center gap-3">
                  <a
                    href={homeData.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-emerald-50 transition-colors hover:bg-white/10"
                  >
                    GitHub
                  </a>
                  <a
                    href={homeData.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-emerald-50 transition-colors hover:bg-white/10"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[2rem] bg-white p-7 text-slate-950 shadow-2xl shadow-black/15 sm:p-9 dark:bg-slate-900 dark:text-white" data-reveal>
              <h3 className="mb-2 text-2xl font-bold text-gray-900 dark:text-white">Send a quick note</h3>
              <p className="mb-6 text-sm text-slate-500 dark:text-slate-400">Portfolio form preview. Use email for direct delivery.</p>
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Demo Form Completed</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm mx-auto">
                    This portfolio preview does not send messages yet. Please use the email address shown here to contact me directly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="youremail@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me what's in your mind."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-xl shadow-sm transition-all text-sm"
                  >
                    Preview Submission
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};