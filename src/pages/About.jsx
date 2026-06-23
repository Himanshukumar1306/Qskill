import React from 'react';
import { TEAM_MEMBERS } from '../services/mockData';
import { motion } from 'framer-motion';
import { 
  FaRocket, 
  FaEye, 
  FaUsers, 
  FaTrophy, 
  FaHeart, 
  FaLightbulb, 
  FaLinkedin, 
  FaTwitter, 
  FaGithub 
} from 'react-icons/fa';

export default function About() {
  const values = [
    { icon: <FaHeart className="w-5 h-5 text-rose-500" />, title: "Student First", desc: "Every curriculum module, doubt resolving protocol, and recruitment campaign is designed keeping students' progress at the center." },
    { icon: <FaLightbulb className="w-5 h-5 text-amber-500" />, title: "Relentless Innovation", desc: "Technology moves fast. We update our curriculum and build portals like CodeStudio to keep learners ahead of industry shifts." },
    { icon: <FaRocket className="w-5 h-5 text-blue-500" />, title: "Quality Education", desc: "No compromised shortcuts. We focus on teaching computer science concepts thoroughly, so engineers can crack any interviews." }
  ];

  return (
    <div className="pb-20">
      
      {/* 1. HERO STORY SECTION */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-b from-slate-50/40 via-white to-white dark:from-slate-900/10 dark:via-[#0B0F19] dark:to-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 flex flex-col gap-5 text-left">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Our Story</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white leading-tight">
              Bridging the Gap Between <br />
              <span className="text-orange-500">College and Industry</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
              Founded in 2016, Coding Ninjas was created with a single objective: to transform how computer science is taught in colleges. Traditional degrees often focus on theory, leaving graduates unprepared for real-world projects.
            </p>
            <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              We designed high-impact bootcamps led by industry experts from companies like Facebook and Amazon. By integrating 1:1 support and high-quality coding problems on our platform, we have empowered over 100k+ alumni to land careers at top product companies.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            {/* Custom SVG Graphic representation */}
            <svg viewBox="0 0 400 400" className="w-full max-w-sm drop-shadow-lg" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="400" height="400" rx="30" fill="#F97316" fillOpacity="0.05" />
              
              {/* Graphic Shapes */}
              <circle cx="200" cy="200" r="120" fill="#F97316" fillOpacity="0.1" />
              <rect x="120" y="120" width="160" height="160" rx="20" fill="#0F172A" />
              
              {/* Code Star */}
              <path d="M200 150 L210 190 L250 200 L210 210 L200 250 L190 210 L150 200 L190 190 Z" fill="#F97316" />
              
              {/* Mini icons */}
              <circle cx="200" cy="80" r="15" fill="#FACC15" />
              <circle cx="90" cy="270" r="10" fill="#38BDF8" />
              <circle cx="310" cy="180" r="12" fill="#22C55E" />
            </svg>
          </div>

        </div>
      </section>

      {/* 2. MISSION & VISION */}
      <section className="py-16 bg-slate-50 dark:bg-slate-900/30 border-y border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          
          {/* Mission Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl shadow-sm flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaRocket className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              To democratize coding education. We provide structured learning paths and professional mentorship to students irrespective of their geographical location or academic college background.
            </p>
          </div>

          {/* Vision Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-8 rounded-3xl shadow-sm flex flex-col gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
              <FaEye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              To build India's premier tech-skill ecosystem, nurturing coding enthusiasts into software architects and engineers who drive global technological breakthroughs.
            </p>
          </div>

        </div>
      </section>

      {/* 3. CORE VALUES */}
      <section className="py-20 bg-white dark:bg-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Our DNA</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Values We Live By</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              These shared guidelines shape how we support students and build our products.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {values.map((val, idx) => (
              <div 
                key={idx}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 rounded-2xl hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-slate-950 flex items-center justify-center border border-slate-100 dark:border-slate-800 shadow-sm shrink-0 mb-4">
                  {val.icon}
                </div>
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base">{val.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2.5 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TEAM MEMBERS */}
      <section className="py-20 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-16">
            <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Leadership</span>
            <h2 className="text-3xl font-black text-slate-900 dark:text-white">Our Founding Ninjas</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Meet the educators and builders directing our academic tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TEAM_MEMBERS.map(member => (
              <div 
                key={member.name}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow text-center flex flex-col items-center gap-4 group"
              >
                <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-orange-500/20 group-hover:scale-105 transition-transform duration-300">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center leading-none">
                  <h4 className="font-extrabold text-sm text-slate-950 dark:text-white">{member.name}</h4>
                  <p className="text-[10px] text-orange-500 font-bold mt-1.5">{member.role}</p>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed mt-2 px-2">
                  {member.bio}
                </p>

                <div className="flex gap-3 mt-2">
                  {member.socials.linkedin && (
                    <a href={member.socials.linkedin} className="text-slate-400 hover:text-orange-500 transition-colors">
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.twitter && (
                    <a href={member.socials.twitter} className="text-slate-400 hover:text-orange-500 transition-colors">
                      <FaTwitter className="w-4 h-4" />
                    </a>
                  )}
                  {member.socials.github && (
                    <a href={member.socials.github} className="text-slate-400 hover:text-orange-500 transition-colors">
                      <FaGithub className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
