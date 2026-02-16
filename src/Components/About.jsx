import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  Target, 
  Eye, 
  MapPin, 
  Building2 
} from 'lucide-react';

// Animation variants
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

const About = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-24 flex flex-col items-center selection:bg-black selection:text-white">
      <div className="max-w-5xl w-full px-6 space-y-32">
        
        {/* ==========================================
            SECTION 1: Our Beginning
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="text-center flex flex-col items-center"
        >
          <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
            Our Beginning
          </div>
          <h1 className="text-5xl md:text-[4.5rem] font-bold tracking-tight mb-8 leading-[1.1]">
            Started in Delhi, <br className="hidden md:block" /> Built for India
          </h1>
          <div className="max-w-3xl space-y-6 text-xl text-gray-500 leading-relaxed">
            <p>
              <strong className="text-gray-900 font-semibold">IMFQUICKIN (IMF PRIVATE LIMITED)</strong> began in January 2026 with a straightforward goal: help insurance professionals do their best work without fighting their software.
            </p>
            <p>
              We noticed that many talented insurance agents and brokers were spending hours on spreadsheets, drowning in WhatsApp messages, and juggling multiple apps just to manage their business. We thought there had to be a better way.
            </p>
            <p className="font-medium text-gray-900 text-2xl pt-4">
              So we started building one.
            </p>
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 2: Who We Are
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <div className="text-center mb-16">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
              Who We Are
            </div>
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              A Young Team <br className="hidden md:block"/> with Real Purpose
            </h2>
          </div>

          <div className="bg-white p-10 md:p-16 rounded-[40px] border border-gray-200 shadow-sm flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/2">
              <p className="text-xl text-gray-600 leading-relaxed">
                We're a small team of developers, designers, and insurance industry enthusiasts based in Naraina Vihar, New Delhi. None of us have decades of corporate history or fancy pedigrees. What we do have is:
              </p>
            </div>
            
            <motion.div 
              variants={staggerContainer}
              className="md:w-1/2 space-y-5"
            >
              {[
                { title: "Technical Skills", desc: "We know how to build reliable software" },
                { title: "Curiosity", desc: "We ask questions and actually listen to answers" },
                { title: "Determination", desc: "We're committed to solving real problems" },
                { title: "Honesty", desc: "We'll tell you what works and what doesn't" },
              ].map((item, index) => (
                <motion.div 
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-4"
                >
                  <div className="mt-1 bg-[#111111] rounded-full p-1 text-white shrink-0">
                    <CheckCircle2 size={16} strokeWidth={3} />
                  </div>
                  <div>
                    <span className="font-bold text-lg">{item.title}</span>
                    <span className="text-gray-500 text-lg ml-2">- {item.desc}</span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 3: What Drives Us
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="w-full"
        >
          <div className="text-center mb-16">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">
              What Drives Us
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <div className="bg-[#111111] text-white p-10 rounded-[32px] shadow-xl">
              <Target className="mb-6 text-gray-300" size={32} />
              <h3 className="text-2xl font-bold mb-4">Mission:</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                Build software that insurance professionals actually enjoy using.
              </p>
            </div>
            
            <div className="bg-[#F3F4F6] p-10 rounded-[32px] border border-gray-200/50">
              <Eye className="mb-6 text-gray-700" size={32} />
              <h3 className="text-2xl font-bold mb-4">Vision:</h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                Make technology accessible to every insurance professional in India, regardless of their business size or technical knowledge.
              </p>
            </div>
          </div>

          <h3 className="text-3xl font-bold mb-8 text-center">Values We Stand By:</h3>
          
          <motion.div 
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { title: "Real Solutions Over Buzzwords", desc: "We care more about solving actual problems than sounding impressive. If a simple solution works, that's what we'll build." },
              { title: "Transparent Progress", desc: "We share what we're working on, what's taking longer than expected, and what we've learned from mistakes." },
              { title: "User Feedback First", desc: "Our roadmap comes from conversations with people who'll actually use our platform, not assumptions in a boardroom." },
              { title: "Sustainable Growth", desc: "We're building a business that grows steadily, not one that burns bright and fades fast." },
            ].map((value, index) => (
              <motion.div 
                key={index} 
                variants={fadeInUp}
                className="bg-white p-8 rounded-[24px] border border-gray-200 hover:shadow-lg transition-shadow duration-300"
              >
                <h4 className="text-xl font-bold mb-3">{value.title}</h4>
                <p className="text-gray-500 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* ==========================================
            SECTION 4: Where We're Based
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
          className="bg-[#EBEBEB] p-10 md:p-16 rounded-[40px] border border-gray-300/50 relative overflow-hidden"
        >
          <div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-6">
            Where We're Based
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-3/5 z-10">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                Located in Naraina Vihar, New Delhi, we're developing our platform from India's capital. This gives us proximity to IRDAI, access to a diverse market, and the ability to understand challenges facing insurance professionals across different regions.
              </p>
              
              <div className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl border border-white/40">
                <div className="flex items-start gap-4">
                  <Building2 className="text-gray-900 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">Our Office:</h4>
                    <p className="text-gray-600 leading-relaxed">
                      H. No. E-166, 1st Floor, Block-E <br />
                      Naraina Vihar, Naraina Village <br />
                      South West Delhi, New Delhi <br />
                      Delhi - 110028
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Minimalist Graphic replacing a map */}
            <div className="md:w-2/5 flex justify-center items-center opacity-20">
              <MapPin size={200} strokeWidth={1} />
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default About;