import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Building, 
  Lightbulb, 
  Laptop, 
  RefreshCw, 
  PenTool, 
  Mail, 
  CheckCircle2,
  ChevronRight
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

const Blog = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-32 overflow-hidden selection:bg-black selection:text-white">
      <div className="max-w-6xl mx-auto px-6 space-y-32">
        
        {/* ==========================================
            SECTION 1: Header
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <BookOpen size={16} /> RESOURCES & BLOG PAGE
          </div>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight mb-8 leading-[1.05]">
            Learning Together
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-3xl leading-relaxed">
            We're documenting our journey and sharing what we learn about insurance technology, building software, and running a startup in India.
          </p>
        </motion.section>

        {/* ==========================================
            SECTION 2: Content Categories
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="w-full"
        >
          <motion.div variants={fadeUp} className="mb-16">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight">
              Content Categories
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Category 1: Building in Public */}
            <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-md">
                <Building size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Building in Public</h3>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 h-20">
                Behind-the-scenes look at how we're developing the platform. What's working, what's challenging, and what we're learning.
              </p>
              <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">Recent posts:</h4>
                <ul className="space-y-4">
                  {[
                    "\"Why We Chose to Build in the Cloud\"",
                    "\"Our First 50 Users: What They Taught Us\"",
                    "\"Making Architecture Decisions as a Small Team\""
                  ].map((post, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium group cursor-default">
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors shrink-0" />
                      <span className="leading-snug">{post}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Category 2: Insurance Industry Insights */}
            <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-md">
                <Lightbulb size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Insurance Industry Insights</h3>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 h-20">
                Understanding the market, regulatory changes, and trends affecting insurance distribution in India.
              </p>
              <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">Recent posts:</h4>
                <ul className="space-y-4">
                  {[
                    "\"Digital Insurance in India: Where We Are in 2026\"",
                    "\"Understanding IRDAI Guidelines for Technology Platforms\"",
                    "\"How Insurance Buying Behavior Is Changing\""
                  ].map((post, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium group cursor-default">
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors shrink-0" />
                      <span className="leading-snug">{post}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Category 3: Using IMFQUICKIN */}
            <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-md">
                <Laptop size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Using IMFQUICKIN</h3>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 h-14">
                Practical guides and tips for getting the most from our platform.
              </p>
              <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">Recent posts:</h4>
                <ul className="space-y-4">
                  {[
                    "\"Setting Up Your First Week on IMFQUICKIN\"",
                    "\"Five Time-Saving Workflows in the Quote Generator\"",
                    "\"Organizing Leads: What Works Best\""
                  ].map((post, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium group cursor-default">
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors shrink-0" />
                      <span className="leading-snug">{post}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Category 4: Product Updates */}
            <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="bg-[#111111] w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-8 shadow-md">
                <RefreshCw size={28} strokeWidth={1.5} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Product Updates</h3>
              <p className="text-lg text-gray-500 leading-relaxed mb-8 h-14">
                Announcements about new features, improvements, and changes to the platform.
              </p>
              <div className="bg-[#F8F9FA] p-6 rounded-3xl border border-gray-100">
                <h4 className="font-semibold text-gray-900 mb-4 text-sm uppercase tracking-wider">Recent updates:</h4>
                <ul className="space-y-4">
                  {[
                    "\"New: Bulk Policy Import Feature\"",
                    "\"Improved: Faster Search Performance\"",
                    "\"Coming Soon: Mobile App Beta\""
                  ].map((post, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-700 font-medium group cursor-default">
                      <ChevronRight size={20} className="text-gray-400 group-hover:text-black transition-colors shrink-0" />
                      <span className="leading-snug">{post}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Category 5: Founder's Notes (Spans full width on large screens) */}
            <motion.div variants={fadeUp} className="bg-[#EBEBEB] p-10 md:p-14 rounded-[40px] border border-gray-300/50 shadow-sm md:col-span-2 flex flex-col md:flex-row gap-10 items-center">
              <div className="md:w-1/2">
                <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center text-gray-900 mb-8 shadow-sm">
                  <PenTool size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-3xl font-bold mb-4">Founder's Notes</h3>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Honest reflections on building a startup, making decisions, and lessons learned.
                </p>
              </div>
              <div className="md:w-1/2 w-full bg-white/60 backdrop-blur-sm p-8 rounded-3xl border border-white/40">
                <h4 className="font-semibold text-gray-900 mb-5 text-sm uppercase tracking-wider">Recent notes:</h4>
                <ul className="space-y-4">
                  {[
                    "\"Why We Started IMFQUICKIN\"",
                    "\"Mistakes We Made in Month One\"",
                    "\"Choosing Simplicity Over Features\""
                  ].map((post, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-800 font-medium group cursor-default text-lg">
                      <ChevronRight size={22} className="text-gray-500 group-hover:text-black transition-colors shrink-0 mt-0.5" />
                      <span className="leading-snug">{post}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

          </div>
        </motion.section>

        {/* ==========================================
            SECTION 3: Join Our Newsletter
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-[#111111] text-white p-10 md:p-16 rounded-[40px] shadow-2xl relative overflow-hidden"
        >
          {/* Subtle light effect */}
          <div className="absolute -top-20 -right-20 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="flex flex-col md:flex-row gap-12 relative z-10">
            <div className="md:w-1/2">
              <div className="flex items-center gap-3 mb-6">
                <Mail size={32} className="text-gray-300" strokeWidth={1.5} />
                <h2 className="text-4xl font-bold tracking-tight">Join Our Newsletter</h2>
              </div>
              <p className="text-xl text-gray-400 leading-relaxed mb-8">
                Get monthly updates about platform improvements, industry insights, and startup learnings.
              </p>
            </div>

            <div className="md:w-1/2 bg-white/5 backdrop-blur-md p-8 md:p-10 rounded-[32px] border border-white/10">
              <h3 className="text-xl font-semibold mb-6 text-white">We promise:</h3>
              <ul className="space-y-5">
                {[
                  "Maximum 2 emails per month",
                  "No spam or sales pitches",
                  "Actual useful content",
                  "Easy unsubscribe"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="bg-white/10 rounded-full p-1 shrink-0">
                      <CheckCircle2 size={20} className="text-gray-300" strokeWidth={2} />
                    </div>
                    <span className="text-lg text-gray-300 leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Blog;