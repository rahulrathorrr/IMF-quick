import React from 'react';
import { motion } from 'framer-motion';
import { 
  Lock, 
  ShieldCheck, 
  Key, 
  Database, 
  UserCog, 
  FileCheck, 
  Download, 
  SlidersHorizontal, 
  Trash2, 
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const pulseGlow = {
  hidden: { opacity: 0.5, scale: 0.8 },
  visible: { 
    opacity: [0.5, 1, 0.5], 
    scale: [0.8, 1, 0.8],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  }
};

const Security = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-32 overflow-hidden selection:bg-black selection:text-white">
      <div className="max-w-6xl mx-auto px-6 space-y-32">
        
        {/* ==========================================
            SECTION 1: How We Protect Your Data
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Lock size={16} /> SECURITY PAGE
          </div>
          <h2 className="text-2xl md:text-3xl text-gray-500 font-medium mb-4">
            How We Protect Your Data
          </h2>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight mb-8 leading-[1.05] max-w-5xl">
            Security We're Building In, <br className="hidden md:block" /> Not Adding Later
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl leading-relaxed">
            As a new platform, we have the advantage of building security into our foundation rather than patching it on afterward.
          </p>
        </motion.section>

        {/* ==========================================
            SECTION 2: What We're Doing
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="bg-[#111111] text-white p-10 md:p-16 rounded-[40px] shadow-2xl relative overflow-hidden"
        >
          {/* Futuristic subtle background glow representing a secure core */}
          <motion.div 
            variants={pulseGlow}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none"
          />

          <motion.div variants={fadeUp} className="relative z-10 mb-16">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              What We're Doing
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {[
              { title: "Encryption Everywhere", desc: "Every piece of data is encrypted when it travels between your device and our servers. It's also encrypted when stored in our database.", icon: ShieldCheck },
              { title: "Secure Access", desc: "We use industry-standard authentication methods. You can enable two-factor authentication for extra protection.", icon: Key },
              { title: "Regular Backups", desc: "Your data is automatically backed up multiple times daily to different geographic locations.", icon: Database },
              { title: "Limited Access", desc: "Only essential team members can access infrastructure. Every access is logged and monitored.", icon: UserCog },
              { title: "Compliance Planning", desc: "We're building with IRDAI guidelines and Indian data protection laws in mind from day one.", icon: FileCheck }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.08)" }}
                  className={`bg-white/5 border border-white/10 p-8 rounded-[24px] backdrop-blur-md transition-all duration-300 ${index === 3 ? 'lg:col-span-1 lg:col-start-1' : ''} ${index === 4 ? 'lg:col-span-2' : ''}`}
                >
                  <div className="bg-white/10 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                    <Icon className="text-gray-300" size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 3: Your Control
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="w-full"
        >
          <motion.div variants={fadeUp} className="mb-16 text-center">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              Your Control
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Data Ownership", 
                desc: "Your data belongs to you. Export it anytime in standard formats.",
                icon: Download
              },
              { 
                title: "Privacy Settings", 
                desc: "Control who can see what within your team. Set different permission levels.",
                icon: SlidersHorizontal
              },
              { 
                title: "Data Retention", 
                desc: "Choose how long to keep old records. Delete data when you no longer need it.",
                icon: Trash2
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  className="bg-white p-10 rounded-[32px] border border-gray-200/60 shadow-sm hover:shadow-lg transition-all duration-300 text-center flex flex-col items-center"
                >
                  <div className="bg-[#F3F4F6] w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <Icon size={32} className="text-[#111111]" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 4: Transparency
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-[#F8F9FA] p-10 md:p-14 rounded-[40px] border border-gray-200 flex flex-col md:flex-row gap-12 items-center"
        >
          <div className="md:w-1/2">
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle size={28} className="text-gray-900" />
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Transparency</h2>
            </div>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              We believe in being honest about where we are in our journey. We're committed to earning your trust through consistent action, not just promises.
            </p>
          </div>

          <div className="md:w-1/2 bg-white p-8 rounded-[24px] shadow-sm border border-gray-100 w-full">
            <h3 className="text-xl font-bold mb-6 text-gray-900">What We're Still Working On:</h3>
            <ul className="space-y-5">
              {[
                "Third-party security audits (scheduled for Q2 2026)",
                "Formal compliance certifications (in process)",
                "Advanced security features (on roadmap)"
              ].map((item, i) => (
                <motion.li 
                  key={i} 
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 bg-gray-100 rounded-full p-1 shrink-0">
                    <CheckCircle2 size={18} className="text-gray-600" />
                  </div>
                  <span className="text-lg text-gray-700 leading-snug">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Security;