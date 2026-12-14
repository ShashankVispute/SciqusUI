import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, Play, Sparkles, Calendar, Building2, Mail, User } from 'lucide-react';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTopic?: string;
}

export const BookDemoModal: React.FC<BookDemoModalProps> = ({
  isOpen,
  onClose,
  preselectedTopic,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    industry: preselectedTopic || 'IT / ITES',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1B2E]/60 backdrop-blur-sm p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-blue-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <>
                <div className="mb-6">
                  <div className="inline-flex items-baseline gap-1.5 mb-2">
                    <span className="font-display text-xl font-extrabold tracking-tight text-[#0E1015]">
                      SCIQUS
                    </span>
                    <span className="font-display text-xl font-medium text-[#0B1CFF]">
                      ams
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#0E1015]">
                    Book a Personalized Demo
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    See how Sciqus AMS helps your team retain accounts, identify upsells, and streamline support.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="text"
                        placeholder="Alex Morgan"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-[#0B1CFF] focus:outline-none focus:ring-2 focus:ring-[#0B1CFF]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      Work Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        required
                        type="email"
                        placeholder="alex@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-[#0B1CFF] focus:outline-none focus:ring-2 focus:ring-[#0B1CFF]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Company
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          required
                          type="text"
                          placeholder="Acme Corp"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full rounded-lg border border-slate-200 pl-10 pr-4 py-2.5 text-sm focus:border-[#0B1CFF] focus:outline-none focus:ring-2 focus:ring-[#0B1CFF]/15 transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                        Industry
                      </label>
                      <select
                        value={form.industry}
                        onChange={(e) => setForm({ ...form, industry: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm bg-white focus:border-[#0B1CFF] focus:outline-none focus:ring-2 focus:ring-[#0B1CFF]/15 transition-all"
                      >
                        <option>Manufacturing</option>
                        <option>IT / ITES</option>
                        <option>Retail</option>
                        <option>Fashion</option>
                        <option>Food & Beverages</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#0B1CFF] px-5 py-3 text-sm font-semibold text-white shadow-md shadow-[#0B1CFF]/20 hover:bg-[#06097A] active:scale-[0.99] transition-all cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    Schedule My Demo
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="py-6 text-center"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#0B1CFF]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0E1015]">
                  Demo Request Confirmed
                </h3>
                <p className="mt-2 text-sm text-slate-600 max-w-sm mx-auto">
                  Thank you, <span className="font-semibold text-[#0B1CFF]">{form.name}</span>. Our account management specialists will reach out to <span className="font-medium">{form.email}</span> shortly.
                </p>
                <button
                  onClick={handleClose}
                  className="mt-6 rounded-full bg-[#0B1CFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#06097A] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

interface WatchVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookDemo: () => void;
}

export const WatchVideoModal: React.FC<WatchVideoModalProps> = ({
  isOpen,
  onClose,
  onBookDemo,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04073E]/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-[#05096B] border border-[#7AA2FF]/25 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#1EE6D6]" />
                <span className="font-display text-sm font-semibold text-white">
                  Sciqus AMS — Product Walkthrough
                </span>
              </div>
              <button
                onClick={onClose}
                aria-label="Close video modal"
                className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-gradient-to-br from-[#0B1CFF]/40 via-[#05096B] to-[#04073E] flex flex-col items-center justify-center p-8 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(30,230,214,0.14),transparent_65%)]" />
              <motion.div
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 border border-white/25 backdrop-blur-md text-white shadow-xl cursor-pointer"
              >
                <Play className="w-8 h-8 fill-white ml-1" />
              </motion.div>
              <h4 className="relative z-10 mt-5 font-display text-xl font-bold text-white">
                AI-Powered Account Management in Action
              </h4>
              <p className="relative z-10 mt-2 max-w-md text-sm text-blue-100/80">
                Discover how Sciqus AMS unifies account health, renewal tracking, upsell qualification, and ticketing insights in one workspace.
              </p>
              <div className="relative z-10 mt-6 flex items-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onBookDemo();
                  }}
                  className="rounded-full bg-[#0B1CFF] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#192BFF] transition-colors cursor-pointer"
                >
                  Book A Live Demo Instead
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
