import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface ContactAndFooterProps {
  onBookDemo: () => void;
  onWatchVideo: () => void;
  onOpenSolutions?: (industry?: string) => void;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  onBookDemo,
  onWatchVideo,
  onOpenSolutions,
}) => {
  const [topic, setTopic] = useState<'Account Growth' | 'Portals' | 'Other'>(
    'Account Growth'
  );
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* "Let's Talk" Section — Deep Indigo & Electric Cobalt Theme */}
      <section
        id="contact-section"
        className="relative bg-[#05096B] py-16 sm:py-24 text-white overflow-hidden border-t border-white/10"
      >
        {/* Electric Cobalt & Cyan Atmospheric Glows */}
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-[380px] w-[520px] rounded-full bg-[#0B1CFF]/55 blur-[130px]" />
        <div className="pointer-events-none absolute -top-24 right-0 h-[300px] w-[420px] rounded-full bg-[#1EE6D6]/12 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#7AA2FF]">
                Get In Touch
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Let&apos;s talk
              </h2>
              <p className="mt-4 text-xs sm:text-sm leading-relaxed text-white/75 max-w-sm">
                Whether you&apos;re looking to modernize account retention or deploy self-service portals, fill out the form and our team will be happy to assist.
              </p>

              <div className="mt-8 space-y-2.5 text-xs sm:text-sm">
                <a
                  href="mailto:demo@sciqus.com"
                  className="flex items-center gap-2 text-white/90 hover:text-[#7AA2FF] transition-colors"
                >
                  <span>demo@sciqus.com</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="mailto:sales@sciqus.com"
                  className="flex items-center gap-2 text-white/90 hover:text-[#7AA2FF] transition-colors"
                >
                  <span>sales@sciqus.com</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="mailto:hello@sciqus.com"
                  className="flex items-center gap-2 text-white/90 hover:text-[#7AA2FF] transition-colors"
                >
                  <span>hello@sciqus.com</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Interactive Form */}
            <div className="lg:col-span-7">
              {!sent ? (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4 rounded-sm border border-white/15 bg-[#04074F]/70 p-6 sm:p-8 backdrop-blur-sm shadow-2xl"
                >
                  {/* Radio Selector */}
                  <div className="flex flex-wrap items-center gap-5 pb-2 text-xs">
                    <span className="text-[#7AA2FF] font-semibold">I am looking for</span>
                    {(['Account Growth', 'Portals', 'Other'] as const).map((opt) => (
                      <label
                        key={opt}
                        className="inline-flex items-center gap-2 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="topic"
                          checked={topic === opt}
                          onChange={() => setTopic(opt)}
                          className="accent-[#7AA2FF]"
                        />
                        <span
                          className={
                            topic === opt ? 'text-white font-semibold' : 'text-white/70'
                          }
                        >
                          {opt}
                        </span>
                      </label>
                    ))}
                  </div>

                  <input
                    required
                    type="text"
                    placeholder="Name"
                    className="w-full rounded-sm border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/45 focus:border-[#7AA2FF] focus:bg-white/[0.1] focus:outline-none transition-colors"
                  />
                  <input
                    required
                    type="email"
                    placeholder="Work Email"
                    className="w-full rounded-sm border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/45 focus:border-[#7AA2FF] focus:bg-white/[0.1] focus:outline-none transition-colors"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      placeholder="Phone"
                      className="w-full rounded-sm border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/45 focus:border-[#7AA2FF] focus:bg-white/[0.1] focus:outline-none transition-colors"
                    />
                    <input
                      type="text"
                      placeholder="Company & Industry"
                      className="w-full rounded-sm border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/45 focus:border-[#7AA2FF] focus:bg-white/[0.1] focus:outline-none transition-colors"
                    />
                  </div>
                  <textarea
                    rows={3}
                    placeholder="Tell us about your account management goals..."
                    className="w-full rounded-sm border border-white/20 bg-white/[0.06] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-white/45 focus:border-[#7AA2FF] focus:bg-white/[0.1] focus:outline-none transition-colors resize-none"
                  />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <label className="inline-flex items-center gap-2 text-xs text-white/75 cursor-pointer">
                      <input type="checkbox" className="accent-[#7AA2FF]" />
                      <span>Subscribe to Sciqus product highlights.</span>
                    </label>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      type="submit"
                      className="rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#05096B] shadow-lg hover:bg-blue-50 transition-colors cursor-pointer"
                    >
                      Send message
                    </motion.button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-sm border border-white/20 bg-[#04074F]/75 p-8 text-center backdrop-blur-sm"
                >
                  <CheckCircle2 className="w-10 h-10 text-[#34F5E5] mx-auto mb-3" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Message Received
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/80">
                    Thank you for reaching out regarding{' '}
                    <span className="text-white font-semibold">{topic}</span>. Our specialists will contact you shortly.
                  </p>
                  <button
                    onClick={() => setSent(false)}
                    className="mt-5 rounded-full border border-white/30 px-5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Electric Blue Footer Band (Matches 00:29 in video) */}
      <footer className="bg-[#0B1CFF] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-5">
              <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                Ready to elevate your account management?
              </h3>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={onBookDemo}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#0E1015] hover:bg-blue-50 transition-colors cursor-pointer"
                >
                  <span>Book A Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={onWatchVideo}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span>Watch Video</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
              <div>
                <div className="font-bold uppercase tracking-wider text-white/60 mb-3">
                  Products
                </div>
                <ul className="space-y-2 text-white/90">
                  <li>
                    <a href="#ams-overview" className="hover:underline">
                      AMS
                    </a>
                  </li>
                  <li>
                    <button
                      onClick={() => onOpenSolutions?.()}
                      className="hover:underline cursor-pointer"
                    >
                      Employee Portal
                    </button>
                  </li>
                  <li>
                    <a href="#portals-section" className="hover:underline">
                      Vendor Portal
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-bold uppercase tracking-wider text-white/60 mb-3">
                  Solutions
                </div>
                <ul className="space-y-2 text-white/90">
                  {(['IT / ITES', 'Manufacturing', 'Retail', 'Fashion', 'Food & Beverages'] as const).map(
                    (ind) => (
                      <li key={ind}>
                        <button
                          onClick={() => onOpenSolutions?.(ind)}
                          className="hover:underline cursor-pointer"
                        >
                          {ind}
                        </button>
                      </li>
                    )
                  )}
                </ul>
              </div>
              <div>
                <div className="font-bold uppercase tracking-wider text-white/60 mb-3">
                  Resources
                </div>
                <ul className="space-y-2 text-white/90">
                  <li>
                    <a href="#insights-section" className="hover:underline">
                      Blogs
                    </a>
                  </li>
                  <li>
                    <button onClick={onBookDemo} className="hover:underline cursor-pointer">
                      Book A Demo
                    </button>
                  </li>
                  <li>Pricing</li>
                </ul>
              </div>
              <div>
                <div className="font-bold uppercase tracking-wider text-white/60 mb-3">
                  Company
                </div>
                <ul className="space-y-2 text-white/90">
                  <li>About Us</li>
                  <li>Join Us</li>
                  <li>
                    <a href="#contact-section" className="hover:underline">
                      Contact Us
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/80">
            <span>© 2025 Sciqus Infotech Private Limited. All Rights Reserved.</span>
            <div className="flex items-center gap-5 font-medium">
              <a
                href="https://www.facebook.com/p/Sciqus-Infotech-100083985831622/?_rdr"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/sciqus/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/sciqus-infotech"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-white/15 text-center text-[11px] leading-relaxed text-white/85 space-y-1">
            <div className="font-semibold text-white">
              Built by Shashank Vispute
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-white/80">
              <span>Nashik, Maharashtra, India</span>
              <span className="opacity-45">|</span>
              <a href="tel:+919404902005" className="hover:text-white hover:underline">
                +91 9404902005
              </a>
              <span className="opacity-45">|</span>
              <a
                href="mailto:shashankvispute100@gmail.com"
                className="hover:text-white hover:underline"
              >
                shashankvispute100@gmail.com
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-white/80">
              <span>
                Portfolio:{' '}
                <a
                  href="https://shashankvispute.netlify.app"
                  target="_blank"
                  rel="noreferrer"
                  className="text-white font-medium hover:underline"
                >
                  shashankvispute.netlify.app
                </a>
              </span>
              <span className="opacity-45">|</span>
              <a
                href="https://www.linkedin.com/in/shashank-vispute-6527b5289"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:underline"
              >
                linkedin.com/in/shashank-vispute-6527b5289
              </a>
              <span className="opacity-45">|</span>
              <a
                href="https://github.com/ShashankVispute"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:underline"
              >
                github.com/ShashankVispute
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
