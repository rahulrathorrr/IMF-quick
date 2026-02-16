import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Sparkles, 
  Rocket, 
  Zap, 
  Plus, 
  Gift, 
  ShieldCheck, 
  Clock 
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

const Pricing = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-32 overflow-hidden selection:bg-black selection:text-white">
      <div className="max-w-7xl mx-auto px-6 space-y-32">
        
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
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6">
            PRICING PAGE
          </div>
          <h2 className="text-2xl md:text-3xl text-gray-500 font-medium mb-4">
            Simple, Honest Pricing
          </h2>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight mb-8 leading-[1.05] max-w-5xl">
            Pay for What You Use, <br className="hidden md:block" /> Not What We Think You Might
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl leading-relaxed">
            We're keeping pricing straightforward. No hidden fees, no surprise charges, no annual contracts required.
          </p>
        </motion.section>

        {/* ==========================================
            SECTION 2: Current Pricing Cards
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
              Current Pricing
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Beta Program Card */}
            <motion.div 
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-[#111111] text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col border border-gray-800"
            >
              {/* Subtle glow */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] pointer-events-none"></div>
              
              <div className="relative z-10 flex-grow">
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="text-gray-300" size={28} />
                  <h3 className="text-2xl font-bold">Beta Program <span className="text-gray-400 text-lg block font-medium mt-1">(Limited Spots)</span></h3>
                </div>
                <div className="mb-6">
                  <span className="text-5xl font-bold tracking-tight">₹0</span>
                  <span className="text-xl text-gray-400 font-medium">/month</span>
                  <p className="text-gray-300 mt-2 font-medium">for first 6 months</p>
                </div>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  We're looking for early adopters who'll give us honest feedback.
                </p>
                <div className="mb-8">
                  <h4 className="font-semibold text-white mb-4">Includes:</h4>
                  <ul className="space-y-4">
                    {[
                      "Up to 250 active policies",
                      "1 user account",
                      "All core features",
                      "Email support",
                      "Feature request priority",
                      "No credit card needed"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-300">
                        <Check className="mt-1 text-white shrink-0" size={18} strokeWidth={2.5} />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative z-10 mt-6 pt-6 border-t border-white/10">
                <p className="text-gray-400 text-sm font-medium">
                  After 6 months: ₹749/month or continue free if you provide regular feedback
                </p>
              </div>
            </motion.div>

            {/* Startup Plan Card */}
            <motion.div 
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-white p-10 rounded-[40px] border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-[#F3F4F6] p-2.5 rounded-xl">
                    <Rocket className="text-gray-900" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">Startup Plan</h3>
                </div>
                <div className="mb-6">
                  <span className="text-5xl font-bold tracking-tight">₹1,499</span>
                  <span className="text-xl text-gray-500 font-medium">/month</span>
                </div>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  For professionals ready to digitize their practice.
                </p>
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Includes:</h4>
                  <ul className="space-y-4">
                    {[
                      "Up to 1,000 active policies",
                      "Up to 3 user accounts",
                      "All current features",
                      "Priority email support",
                      "Feature updates included",
                      "Cancel anytime"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <Check className="mt-1 text-black shrink-0" size={18} strokeWidth={2.5} />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>

            {/* Growth Plan Card */}
            <motion.div 
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="bg-[#F8F9FA] p-10 rounded-[40px] border border-gray-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="flex-grow">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white p-2.5 rounded-xl shadow-sm border border-gray-100">
                    <Zap className="text-gray-900" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold">Growth Plan</h3>
                </div>
                <div className="mb-6">
                  <span className="text-5xl font-bold tracking-tight">₹3,499</span>
                  <span className="text-xl text-gray-500 font-medium">/month</span>
                </div>
                <p className="text-gray-500 mb-8 leading-relaxed">
                  For teams managing larger volumes.
                </p>
                <div className="mb-8">
                  <h4 className="font-semibold text-gray-900 mb-4">Includes:</h4>
                  <ul className="space-y-4">
                    {[
                      "Up to 5,000 active policies",
                      "Up to 10 user accounts",
                      "Advanced analytics",
                      "Phone support",
                      "Custom branding options",
                      "API access (when available)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-gray-600">
                        <Check className="mt-1 text-black shrink-0" size={18} strokeWidth={2.5} />
                        <span className="leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 3: Add-Ons & Free Forever Grid
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Add-Ons */}
          <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm">
            <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Plus className="text-gray-400" /> Add-Ons
            </h3>
            <ul className="space-y-6">
              {[
                { name: "Extra User:", price: "₹299/month per user" },
                { name: "Additional Policy Storage:", price: "₹499/month per 1,000 policies" },
                { name: "WhatsApp Integration:", price: "₹999/month (when available)" },
                { name: "Priority Support:", price: "₹1,999/month" }
              ].map((item, i) => (
                <li key={i} className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 border-b border-gray-100 last:border-0 last:pb-0 gap-2">
                  <span className="text-lg font-semibold text-gray-900">{item.name}</span>
                  <span className="text-lg text-gray-600">{item.price}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* What's Free Forever */}
          <motion.div variants={fadeUp} className="bg-[#EBEBEB] p-10 rounded-[40px] border border-gray-300/50">
            <h3 className="text-3xl font-bold mb-4 flex items-center gap-3">
              <Gift className="text-gray-600" /> What's Free Forever
            </h3>
            <p className="text-xl text-gray-600 font-medium mb-8">For Everyone:</p>
            <ul className="space-y-5">
              {[
                "Platform updates and improvements",
                "Basic security features",
                "Data export capability",
                "Community support access"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-white rounded-full p-1 shrink-0 shadow-sm">
                    <Check size={18} className="text-black" strokeWidth={3} />
                  </div>
                  <span className="text-lg text-gray-700 leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

        {/* ==========================================
            SECTION 4: Our Pricing Philosophy
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-white p-10 md:p-14 rounded-[40px] border border-gray-200 shadow-sm text-center max-w-4xl mx-auto"
        >
          <div className="flex justify-center mb-6">
            <ShieldCheck size={40} className="text-gray-900" strokeWidth={1.5} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            Our Pricing Philosophy
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-10">
            We're pricing to sustain our business while keeping it accessible. As we grow and add features, we'll adjust pricing - but we'll always notify existing users 60 days in advance.
          </p>
          
          <div className="bg-[#F8F9FA] p-8 rounded-[24px] border border-gray-200/60 inline-block text-left">
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2 text-gray-900">
              <Clock size={20} className="text-gray-500" /> Early Adopter Guarantee:
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Sign up in 2026, and your base price won't increase for 2 years.
            </p>
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Pricing;