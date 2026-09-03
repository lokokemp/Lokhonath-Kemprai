import React, { useState } from 'react';
import { StarburstIcon } from './StarburstIcon';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const NewsletterStrip: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
    }, 4000);
  };

  return (
    <div className="bg-[#111111] text-white py-12 md:py-16 border-b border-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left info */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <StarburstIcon size={16} color="#F04432" />
              <span className="font-mono text-xs text-[#F04432] font-bold uppercase tracking-widest">
                STUDIO DISPATCHES
              </span>
            </div>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-2">
              Stay in the loop with experimental releases & design essays.
            </h3>
            <p className="text-xs sm:text-sm text-white/60">
              Delivered once a quarter. Zero marketing clutter or automated junk.
            </p>
          </div>

          {/* Right form */}
          <div className="lg:col-span-6">
            {submitted ? (
              <div className="p-4 bg-white/10 border border-[#F04432] flex items-center gap-3 text-white">
                <CheckCircle2 size={20} className="text-[#F04432] shrink-0" />
                <div>
                  <p className="font-display font-bold text-sm">YOU'RE ON THE LIST.</p>
                  <p className="text-xs text-white/70">Welcome to the private studio dispatch index.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address..."
                  required
                  className="grow px-4 py-3.5 bg-white/5 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-hidden focus:border-[#F04432] transition-colors"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-[#F04432] text-white font-mono text-xs font-bold uppercase tracking-wider hover:bg-white hover:text-[#111111] transition-colors flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <ArrowRight size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
