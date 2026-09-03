import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { DESIGNER_INFO } from '../data/portfolioData';
import { ArrowUpRight, Copy, Check, Send, Mail, MapPin, Phone } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'Product Design & UI/UX',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(DESIGNER_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 md:py-32 border-b border-[#111111]/20 bg-[#F3F1ED]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Big Editorial Headline */}
        <div className="mb-16">
          <h3 className="font-display font-black text-4xl sm:text-6xl md:text-7xl lg:text-[76px] leading-[0.92] tracking-tighter text-[#111111]">
            LET'S MAKE SOMETHING
            <br />
            <span className="text-[#F04432]">UNFORGETTABLE.</span>
          </h3>
        </div>

        {/* 2-Column Split: Info on Left, Inquiry Form on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct channels & credentials */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div className="space-y-6">
              <p className="text-base sm:text-lg text-[#111111]/80 leading-relaxed">
                Currently open to internships & collaborations
              </p>

              {/* Contact Cards */}
              <div className="space-y-3 pt-4">
                {/* Email Box with Copy Action */}
                <div className="p-4 border-2 border-[#111111] bg-white flex items-center justify-between group">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Mail size={18} className="text-[#F04432] shrink-0" />
                    <a
                      href={`mailto:${DESIGNER_INFO.email}`}
                      className="font-mono text-xs sm:text-sm font-bold text-[#111111] truncate hover:text-[#F04432] transition-colors"
                    >
                      {DESIGNER_INFO.email}
                    </a>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 text-[#111111]/60 hover:text-[#111111] transition-colors cursor-pointer"
                    title="Copy email to clipboard"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Location & Status */}
                <div className="p-4 border border-[#111111]/20 bg-transparent flex items-center justify-between font-mono text-xs text-[#111111]/80">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-[#111111]/50 shrink-0" />
                    <span>{DESIGNER_INFO.location}</span>
                  </div>
                  <span className="text-[#F04432] font-bold">IST (UTC+5:30)</span>
                </div>
              </div>
            </div>

            {/* Social Network Directory */}
            <div className="pt-6 border-t border-[#111111]/20">
              <span className="font-mono text-[10px] text-[#111111]/40 uppercase tracking-widest block mb-4">
                DIGITAL PRESENCE & FOUNDRIES
              </span>
              <div className="flex flex-wrap gap-4">
                {Object.entries(DESIGNER_INFO.social).map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center gap-1 text-xs font-mono font-bold uppercase text-[#111111] hover:text-[#F04432] transition-colors"
                  >
                    <span>{network}</span>
                    <ArrowUpRight size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border-2 border-[#111111] bg-white p-6 sm:p-8 md:p-10 shadow-sm relative">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 bg-[#111111] text-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check size={32} className="text-[#F04432]" />
                  </div>
                  <h4 className="font-display font-black text-3xl text-[#111111]">
                    TRANSMISSION RECEIVED.
                  </h4>
                  <p className="text-sm text-[#111111]/70 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out, <span className="font-bold text-[#111111]">{formData.name}</span>. I review all project inquiries personally and will respond within 24–48 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        service: 'Product Design & UI/UX',
                        message: '',
                      });
                    }}
                    className="mt-6 px-6 py-2.5 border border-[#111111] font-mono text-xs font-bold uppercase hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  >
                    SEND ANOTHER INQUIRY
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                        YOUR NAME *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Maya Lin"
                        className="w-full px-4 py-3 bg-[#F3F1ED] border border-[#111111]/30 text-[#111111] placeholder:text-[#111111]/40 text-sm focus:outline-hidden focus:border-[#111111] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                        EMAIL ADDRESS *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="maya@company.com"
                        className="w-full px-4 py-3 bg-[#F3F1ED] border border-[#111111]/30 text-[#111111] placeholder:text-[#111111]/40 text-sm focus:outline-hidden focus:border-[#111111] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Service type selection */}
                  <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                      DISCIPLINE / PRIMARY SERVICE
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F3F1ED] border border-[#111111]/30 text-[#111111] text-sm focus:outline-hidden focus:border-[#111111] transition-colors cursor-pointer"
                    >
                      <option value="Product Design & UI/UX">Product Design & UI/UX</option>
                      <option value="Brand Identity & Typography">Brand Identity & Typography</option>
                      <option value="Creative Development & WebGL">Creative Development & WebGL</option>
                      <option value="Motion Graphics & 3D">Motion Graphics & 3D</option>
                      <option value="Art Direction & Full System">Art Direction & Full System</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-mono text-xs font-bold uppercase tracking-wider text-[#111111] mb-2">
                      PROJECT BRIEF / DETAILS
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your product, timeline, goals, and existing materials..."
                      className="w-full px-4 py-3 bg-[#F3F1ED] border border-[#111111]/30 text-[#111111] placeholder:text-[#111111]/40 text-sm focus:outline-hidden focus:border-[#111111] transition-colors resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#111111] text-white font-mono text-xs md:text-sm font-bold tracking-widest uppercase hover:bg-[#F04432] transition-colors duration-300 flex items-center justify-center gap-3 shadow-xs cursor-pointer"
                  >
                    <span>SEND INQUIRY PROPOSAL</span>
                    <Send size={16} />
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
