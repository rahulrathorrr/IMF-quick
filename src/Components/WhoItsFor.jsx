import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  User, 
  Users, 
  Store, 
  HeartHandshake, 
  ShieldPlus, 
  Car, 
  Building2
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

const listStagger = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
};

const WhoItsFor = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-32 overflow-hidden selection:bg-black selection:text-white">
      <div className="max-w-6xl mx-auto px-6 space-y-32">
        
        {/* ==========================================
            SECTION 1: Built for Insurance Professionals
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="text-center mb-24"
        >
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">
            WHO IT'S FOR
          </div>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight leading-[1.05]">
            Built for Insurance <br className="hidden md:block" /> Professionals
          </h1>
        </motion.section>

        {/* Profiles Content */}
        <div className="space-y-12">
          
          {/* Profile 1: Independent Insurance Agents */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col lg:flex-row gap-8 bg-white p-10 md:p-14 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-500"
          >
            <motion.div variants={fadeUp} className="lg:w-1/2">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg">
                <User size={28} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Independent Insurance Agents</h2>
              <p className="text-xl text-gray-500 leading-relaxed pr-4">
                You wear many hats running your own practice. Our platform handles the administrative burden so you can focus on building relationships and closing policies.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="lg:w-1/2 bg-[#F8F9FA] p-8 md:p-10 rounded-[32px] border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-gray-900">What it helps with:</h3>
              <ul className="space-y-4">
                {[
                  "Organizing leads without complex systems",
                  "Creating quotes that look professional",
                  "Tracking policies and renewals automatically",
                  "Understanding your business performance",
                  "Working from anywhere"
                ].map((item, i) => (
                  <motion.li variants={listStagger} key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-white border border-gray-200 rounded-full p-1 shadow-sm shrink-0">
                      <Check size={16} className="text-black" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-gray-600 leading-snug">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Profile 2: Small Brokerage Teams */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col lg:flex-row-reverse gap-8 bg-[#111111] text-white p-10 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden"
          >
             {/* Subtle glow effect */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div variants={fadeUp} className="lg:w-1/2 relative z-10">
              <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 backdrop-blur-md border border-white/10">
                <Users size={28} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Small Brokerage Teams</h2>
              <p className="text-xl text-gray-400 leading-relaxed pr-4">
                When you're managing multiple people and hundreds of policies, you need coordination without chaos. We provide shared access and clear visibility.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="lg:w-1/2 bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-[32px] border border-white/10 relative z-10">
              <h3 className="text-xl font-bold mb-6 text-white">What it helps with:</h3>
              <ul className="space-y-4">
                {[
                  "Central database everyone can access",
                  "Assigning leads to team members",
                  "Tracking who's doing what",
                  "Sharing templates and resources",
                  "Monitoring team performance"
                ].map((item, i) => (
                  <motion.li variants={listStagger} key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-white/10 border border-white/20 rounded-full p-1 shrink-0">
                      <Check size={16} className="text-white" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-gray-300 leading-snug">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

          {/* Profile 3: Point-of-Sale Agents */}
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="flex flex-col lg:flex-row gap-8 bg-white p-10 md:p-14 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-shadow duration-500"
          >
            <motion.div variants={fadeUp} className="lg:w-1/2">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg">
                <Store size={28} strokeWidth={1.5} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Point-of-Sale Agents</h2>
              <p className="text-xl text-gray-500 leading-relaxed pr-4">
                Working at a bank branch or retail location? You need quick access to customer information and fast quote generation.
              </p>
            </motion.div>
            
            <motion.div variants={fadeUp} className="lg:w-1/2 bg-[#F8F9FA] p-8 md:p-10 rounded-[32px] border border-gray-100">
              <h3 className="text-xl font-bold mb-6 text-gray-900">What it helps with:</h3>
              <ul className="space-y-4">
                {[
                  "Rapid lead capture during interactions",
                  "Instant quote creation",
                  "Mobile access for flexibility",
                  "Simple interface for quick training",
                  "Reliable performance"
                ].map((item, i) => (
                  <motion.li variants={listStagger} key={i} className="flex items-start gap-4">
                    <div className="mt-1 bg-white border border-gray-200 rounded-full p-1 shadow-sm shrink-0">
                      <Check size={16} className="text-black" strokeWidth={3} />
                    </div>
                    <span className="text-lg text-gray-600 leading-snug">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>

        </div>

        {/* ==========================================
            SECTION 2: Types of Insurance We Support
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="pt-16"
        >
          <motion.div variants={fadeUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              Types of Insurance We Support
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { 
                title: "Life Insurance", 
                desc: "Term plans, endowment policies, ULIPs, pension products - manage the full lifecycle from proposal to claims.",
                icon: HeartHandshake
              },
              { 
                title: "Health Insurance", 
                desc: "Individual and family floaters, senior citizen plans, top-up covers, and critical illness policies.",
                icon: ShieldPlus
              },
              { 
                title: "General Insurance", 
                desc: "Motor insurance (two-wheeler and four-wheeler), home insurance, travel insurance, and personal accident cover.",
                icon: Car
              },
              { 
                title: "Commercial Products", 
                desc: "Business insurance, professional indemnity, fire insurance, and marine coverage.",
                icon: Building2
              }
            ].map((type, index) => {
              const Icon = type.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white p-10 rounded-[32px] border border-gray-200/60 shadow-sm hover:shadow-lg transition-all duration-300"
                >
                  <Icon className="mb-6 text-[#111111]" size={36} strokeWidth={1.5} />
                  <h3 className="text-2xl font-bold mb-4">{type.title}</h3>
                  <p className="text-lg text-gray-500 leading-relaxed">{type.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default WhoItsFor;