'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Youtube, Users, MessageSquare, Star, GraduationCap, Binary, Atom } from 'lucide-react';
import { MathBackground } from '@/components/MathBackground';
import { GlassCard } from '@/components/GlassCard';

export default function Page() {
  return (
    <main className="relative min-h-screen font-sans selection:bg-cyan-500/30 hero-glow overflow-x-hidden">
      <MathBackground />

      {/* Theme Header */}
      <header className="relative z-20 max-w-6xl mx-auto px-6 pt-12 flex justify-between items-center">
        <div className="text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold text-cyan-400 opacity-80">
          Interstellar Mathematics
        </div>
        <div className="hidden md:block h-[1px] flex-grow mx-8 bg-gradient-to-r from-transparent via-cyan-900 to-transparent"></div>
        <div className="text-[10px] md:text-xs tracking-[0.4em] uppercase opacity-60">
          Est. 2024
        </div>
      </header>

      {/* Hero Section - 12 Column Layout */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-20 pb-32 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Left Column - Image (col-4) */}
        <div className="md:col-span-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative group"
          >
            {/* Outer Glow */}
            <div className="absolute -inset-1 bg-cyan-400 rounded-full blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative w-64 h-64 rounded-full overflow-hidden border-2 border-cyan-400/50 shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
               <Image
                src="https://i.postimg.cc/nVg4Fq3R/Whats-App-Image-2026-01-05-at-08-20-43-c113e2d2.jpg"
                alt="Eng. Shehab Elebady"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
                priority
              />
            </div>

            {/* The Math Star Badge */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#020617] border border-cyan-400/30 px-6 py-1.5 rounded-full text-[10px] uppercase tracking-[0.3em] text-cyan-400 font-bold whitespace-nowrap shadow-lg backdrop-blur-sm">
              The Math Star
            </div>
          </motion.div>
        </div>

        {/* Right Column - Text (col-8) */}
        <div className="md:col-span-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white leading-tight">
              Eng. Shehab <span className="text-cyan-400 math-glow">Elebady</span>
            </h1>
            <p className="text-xl md:text-2xl text-cyan-200/70 font-light italic flex items-center gap-2">
              From <span className="text-cyan-400 font-bold drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">Zero</span> to <span className="text-white font-bold text-glow">Hero</span> in Mathematics <Star size={18} className="text-white fill-white inline animate-pulse" />
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.5, duration: 0.8 }}
             className="max-w-2xl"
          >
            <p className="text-slate-400 leading-relaxed text-lg font-light">
              A distinguished <span className="text-slate-200 font-medium">Computer Engineering</span> graduate and premier Mathematics educator specialized in language schools. Widely acclaimed as the &quot;Star&quot; of pedagogical mathematics, Eng. Shehab combines technical engineering precision with a modern analytical approach to empower students toward academic excellence and problem-solving mastery.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Section Divider - Grid Motif */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-900/50 to-transparent"></div>
      </div>

      {/* About Details Grid */}
      <section className="max-w-6xl mx-auto px-6 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4 text-cyan-400">
            <GraduationCap className="w-8 h-8" />
            <div className="h-px flex-grow bg-cyan-900/30"></div>
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Analytical Methodology</h2>
          <p className="text-slate-400 leading-relaxed font-light">
            With an engineering foundation, Shehab employs a technology-driven approach to teaching. He believes mathematics is the foundational logic for life, transforming complex theories into intuitive problem-solving models.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center">
                <Binary className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-widest text-slate-500">Binary Logic</span>
             </div>
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center">
                <Atom className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-widest text-slate-500">Physics Base</span>
             </div>
             <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center">
                <Star className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <span className="text-[10px] uppercase tracking-widest text-slate-500">Star Pedagogy</span>
             </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-card-theme p-8 rounded-3xl space-y-6"
        >
          <h3 className="text-xl font-semibold text-white">Academic Commitment</h3>
          <p className="text-slate-400 font-light leading-relaxed">
            Every lesson is designed to guide students along a definitive learning path. From foundational principles to advanced model exams, the focus remains on consistent academic mastery and student success.
          </p>
          <ul className="space-y-4">
            {['Expert Language School Support', 'Engineering-Grade Precision', 'Modern Technology Integration'].map((item, idx) => (
              <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_cyan]"></div>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* Link Grid - Sophisticated UI */}
      <section className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard
            title="Watch Model Exams"
            description="Exclusive video solutions on YouTube"
            icon={<Youtube size={24} />}
            href="https://www.youtube.com/@engshehabelebady1"
          />
          <GlassCard
            title="Student Community"
            description="24/7 Q&A support WhatsApp group"
            icon={<Users size={24} />}
            href="https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb"
          />
          <GlassCard
            title="Direct Contact"
            description="Consultations & private sessions"
            icon={<MessageSquare size={24} />}
            href="https://wa.me/201201212002"
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 py-20 flex flex-col md:flex-row justify-between items-center gap-6 border-t border-white/5">
        <div className="text-[10px] uppercase tracking-[0.4em] text-slate-500">
          © {new Date().getFullYear()} Stellar Mathematics System
        </div>
        <div className="text-[10px] uppercase tracking-[0.4em] text-cyan-400/50">
          From Engineering to Educational Excellence
        </div>
      </footer>
    </main>
  );
}
