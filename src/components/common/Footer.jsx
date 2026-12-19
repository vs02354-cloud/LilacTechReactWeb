import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { LinkedinIcon, TwitterIcon, GithubIcon } from './SocialIcons';
import { newsletterApi } from '../../services/api';
import logoImg from '../../assets/MLogo.png';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus({ state: 'error', message: 'Please enter a valid email address.' });
      return;
    }

    setStatus({ state: 'loading', message: '' });
    try {
      const res = await newsletterApi.subscribe({ email });
      setStatus({ state: 'success', message: res.message || 'Subscribed successfully!' });
      setEmail('');
    } catch (err) {
      setStatus({ state: 'error', message: err.message || 'Failed to subscribe.' });
    }
  };

  const services = [
    { name: 'AI Development', slug: 'ai-development' },
    { name: 'Generative AI', slug: 'generative-ai' },
    { name: 'AI Agents', slug: 'ai-agents' },
    { name: 'AI Automation', slug: 'ai-automation' },
    { name: 'SaaS Solutions', slug: 'saas-solutions' },
    { name: 'Web Development', slug: 'web-development' },
    { name: 'Mobile App Development', slug: 'mobile-app-development' },
    { name: 'Cloud Solutions', slug: 'cloud-and-devops' },
    { name: 'Data Analytics', slug: 'data-analytics' },
    { name: 'Cybersecurity', slug: 'cybersecurity' },
    { name: 'AI Consulting', slug: 'it-consulting' },
  ];

  const quickLinks = [
    { name: 'About Company', path: '/about' },
    { name: 'Portfolio & Case Studies', path: '/portfolio' },
    { name: 'Insights & Blog', path: '/blog' },
    { name: 'Careers & Hiring', path: '/careers' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Request a Quote', path: '/quote' },
  ];

  return (
    <footer className="bg-[#F4F1FA] dark:bg-[#110D1F]/95 text-[#4C4660] dark:text-[#C1B9D0] pt-16 pb-12 border-t border-[#E5DFF3] dark:border-[rgba(224,211,255,0.12)] relative overflow-hidden backdrop-blur-sm">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#9B7EDE]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#9B7EDE]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#E2DAF2] dark:border-slate-800">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-block group">
              <img
                src={logoImg}
                alt="LilacTechSys"
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
              />
            </Link>

            <p className="text-sm text-[#4C4660] dark:text-[#a9a3b5] max-w-sm leading-relaxed">
              Building intelligent technology for a smarter future. Helping businesses innovate, automate, and grow through digital solutions.
            </p>

            <div className="pt-2 space-y-2 text-sm text-[#4C4660] dark:text-[#a9a3b5]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#6D4AC9] dark:text-[#c7a7ff] shrink-0" />
                <span>India · Canada · Global Reach</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6D4AC9] dark:text-[#c7a7ff] shrink-0" />
                <a href="mailto:hello@lilactechsys.com" className="hover:text-[#6D4AC9] dark:hover:text-white transition-colors">
                  hello@lilactechsys.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6D4AC9] dark:text-[#c7a7ff] shrink-0" />
                <span>+1-3689995089, +91-9399551898</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LilacTechSys on LinkedIn"
                className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-[#E2DAF2] dark:border-transparent hover:bg-[#6D4AC9] hover:text-white flex items-center justify-center transition-colors text-[#5C5572] dark:text-slate-400"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LilacTechSys on Twitter"
                className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-[#E2DAF2] dark:border-transparent hover:bg-[#6D4AC9] hover:text-white flex items-center justify-center transition-colors text-[#5C5572] dark:text-slate-400"
              >
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LilacTechSys on GitHub"
                className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-[#E2DAF2] dark:border-transparent hover:bg-[#6D4AC9] hover:text-white flex items-center justify-center transition-colors text-[#5C5572] dark:text-slate-400"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-[#141022] dark:text-white font-semibold text-sm tracking-wider uppercase mb-4 font-['Poppins']">
              Core Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#524C66] dark:text-slate-400 hover:text-[#6D4AC9] dark:hover:text-purple-300 transition-colors flex items-center gap-1 group"
                  >
                    <span>{service.name}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/services" className="text-[#6D4AC9] dark:text-[#c7a7ff] hover:underline text-xs font-semibold">
                  View All {services.length} Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-[#141022] dark:text-white font-semibold text-sm tracking-wider uppercase mb-4 font-['Poppins']">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-[#524C66] dark:text-slate-400 hover:text-[#6D4AC9] dark:hover:text-purple-300 transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="text-[#141022] dark:text-white font-semibold text-sm tracking-wider uppercase mb-4 font-['Poppins']">
              Tech Radar Newsletter
            </h4>
            <p className="text-xs text-[#524C66] dark:text-slate-400 mb-3 leading-relaxed">
              Bi-weekly engineering memos on cloud resilience, zero-trust security, and modern web architectures.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter corporate email"
                  id="newsletter-email-input"
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-800/80 border border-[#DCD4F0] dark:border-slate-700 rounded-xl text-sm text-[#141022] dark:text-white placeholder-[#8D85A3] dark:placeholder-slate-500 focus:outline-none focus:border-[#7C5CE0] focus:ring-1 focus:ring-[#7C5CE0] transition-all"
                  required
                />
                <button
                  type="submit"
                  id="newsletter-submit-btn"
                  disabled={status.state === 'loading'}
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-[#7C5CE0] hover:bg-[#5B3BA8] text-white rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              {status.state === 'success' && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{status.message}</span>
                </p>
              )}
              {status.state === 'error' && (
                <p className="text-xs text-rose-600 dark:text-rose-400 mt-1">{status.message}</p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#6B6480] dark:text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} LilacTechSys Solutions Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-[#141022] dark:hover:text-slate-400 transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#141022] dark:hover:text-slate-400 transition-colors">
              Terms of Service
            </Link>
            <Link to="/admin/login" className="hover:text-[#6D4AC9] dark:hover:text-purple-400 transition-colors">
              Staff Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
