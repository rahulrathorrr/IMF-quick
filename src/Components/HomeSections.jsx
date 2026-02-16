import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Code2, 
  MousePointer2, 
  RefreshCcw, 
  MapPin, 
  Cloud 
} from 'lucide-react';

// Animation variants for scroll reveal
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const HomeSections = () => {
  return (
    <div className="w-full bg-[#FAFAFA] text-[#111111] font-sans pt-12 pb-24 flex flex-col items-center">
      <div className="max-w-6xl w-full px-6 space-y-32">
        
        {/* ==========================================
            SECTION 1: What We're Creating Section
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="flex flex-col items-center text-center"
        >
          <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight mb-6 leading-tight">
            A Fresh Approach to <br className="hidden md:block" /> Insurance Technology
          </h2>
          <p className="text-xl md:text-2xl text-gray-500 mb-16 max-w-4xl leading-snug">
            We're a technology startup building software that helps insurance agents and brokers work smarter. Our platform brings together lead management, policy tracking, and client communication in one simple interface.
          </p>

          <div className="w-full text-left">
            <h3 className="text-2xl font-semibold mb-8 pl-2">What Makes Us Different:</h3>
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {[
                { title: "Built from Scratch", desc: "Modern codebase designed for today's needs", icon: Code2 },
                { title: "Genuinely Simple", desc: "No complicated workflows or confusing menus", icon: MousePointer2 },
                { title: "Always Improving", desc: "We ship new features based on real feedback", icon: RefreshCcw },
                { title: "Made in India", desc: "Built for the Indian insurance ecosystem", icon: MapPin },
                { title: "Truly Cloud-Based", desc: "Access your work from anywhere, anytime", icon: Cloud },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div 
                    key={index} 
                    variants={fadeInUp}
                    className="bg-[#F3F4F6] p-8 rounded-[24px] border border-gray-200/50 hover:shadow-lg transition-shadow duration-300"
                  >
                    <Icon className="text-gray-700 mb-5" size={28} strokeWidth={1.5} />
                    <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
                    <p className="text-gray-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 2: Our Development Journey Section
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="w-full"
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              What We're Working On
            </h2>
          </div>

          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Phase 1 */}
            <motion.div variants={fadeInUp} className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-200">
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Phase 1</div>
              <h3 className="text-2xl font-bold mb-4">Core Platform <br/><span className="text-gray-500 text-lg font-medium">(Currently Building)</span></h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Creating the foundation - a clean, fast interface for managing insurance leads, generating quotes, and tracking policies. We're focusing on getting the basics right before adding complexity.
              </p>
            </motion.div>

            {/* Phase 2 */}
            <motion.div variants={fadeInUp} className="bg-[#111111] text-white p-10 rounded-[32px] shadow-xl">
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Phase 2</div>
              <h3 className="text-2xl font-bold mb-4">Smart Features <br/><span className="text-gray-400 text-lg font-medium">(Coming Soon)</span></h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Adding intelligent automation like renewal reminders, follow-up suggestions, and performance insights. These will help you focus on conversations, not administrative work.
              </p>
            </motion.div>

            {/* Phase 3 */}
            <motion.div variants={fadeInUp} className="bg-[#F3F4F6] p-10 rounded-[32px] border border-gray-200/50">
              <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Phase 3</div>
              <h3 className="text-2xl font-bold mb-4">Advanced Tools <br/><span className="text-gray-500 text-lg font-medium">(On Roadmap)</span></h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Integrations with insurance companies, advanced analytics, and mobile apps. We're building step by step, learning as we grow.
              </p>
            </motion.div>
          </motion.div>
        </motion.section>

        {/* ==========================================
            SECTION 3: Technology We're Using Section
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="flex flex-col items-center text-center bg-white p-12 md:p-20 rounded-[40px] border border-gray-200 shadow-sm"
        >
          <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight mb-6 leading-tight">
            Modern Stack, <br className="hidden md:block" /> Reliable Foundation
          </h2>
          <p className="text-xl md:text-2xl text-gray-500 mb-12 max-w-3xl leading-snug">
            Our platform runs entirely in the cloud, which means:
          </p>

          <div className="text-left max-w-2xl w-full mx-auto space-y-5 mb-12">
            {[
              { title: "No Installation Needed", desc: "Just open your browser and start working" },
              { title: "Always Up-to-Date", desc: "New features appear automatically" },
              { title: "Secure by Design", desc: "Your data is encrypted and regularly backed up" },
              { title: "Fast Performance", desc: "Optimized code for quick loading" },
              { title: "Mobile Ready", desc: "Works on any device with internet" },
            ].map((item, index) => (
              <motion.div 
                key={index}
                variants={fadeInUp}
                className="flex items-start gap-4"
              >
                <div className="mt-1 bg-black rounded-full p-1 text-white shrink-0">
                  <CheckCircle2 size={16} strokeWidth={3} />
                </div>
                <div>
                  <span className="font-bold text-lg">{item.title}</span>
                  <span className="text-gray-500 text-lg ml-2">- {item.desc}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <p className="text-xl text-gray-600 max-w-3xl leading-relaxed font-medium">
            We're using proven technologies to build something reliable while staying flexible enough to adapt as we learn.
          </p>
        </motion.section>

      </div>
    </div>
  );
};

export default HomeSections;