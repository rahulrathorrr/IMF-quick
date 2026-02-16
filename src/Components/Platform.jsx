import React from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  LayoutDashboard, 
  FileText, 
  FolderOpen, 
  Users, 
  BarChart3, 
  Bell, 
  MessageCircle, 
  Calculator, 
  Smartphone, 
  Users2, 
  Cloud, 
  Rocket, 
  Link, 
  ShieldCheck
} from 'lucide-react';

// Advanced futuristic animation variants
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

const floatAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-5, 5, -5],
    transition: { duration: 6, repeat: Infinity, ease: "easeInOut" }
  }
};

const Platform = () => {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111] font-sans pt-20 pb-32 overflow-hidden selection:bg-black selection:text-white">
      <div className="max-w-6xl mx-auto px-6 space-y-40">
        
        {/* ==========================================
            SECTION 1: What We're Building
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col items-center text-center"
        >
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <Rocket size={16} /> What We're Building
          </div>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight mb-8 leading-[1.05]">
            Software That Works <br className="hidden md:block" /> the Way You Do
          </h1>
          <p className="text-xl md:text-2xl text-gray-500 max-w-4xl leading-relaxed">
            IMFQUICKIN is a web-based platform designed specifically for insurance agents and brokers in India. Instead of forcing you to adapt to complicated software, we're building tools that match how you naturally work.
          </p>
        </motion.section>

        {/* ==========================================
            SECTION 2: Current Features (Version 1.0)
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
              Current Features <span className="text-gray-400 text-3xl font-medium">(Version 1.0)</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                id: "1",
                title: "Lead Tracking Dashboard",
                icon: LayoutDashboard,
                desc: "Keep all your potential clients organized in one place. Capture leads from calls, messages, or walk-ins. See at a glance who needs follow-up and when.",
                list: ["Add leads quickly with minimal typing", "Set reminders for follow-ups", "Add notes after conversations", "Filter by status, insurance type, or date", "Export lists when needed"]
              },
              {
                id: "2",
                title: "Quote Generator",
                icon: FileText,
                desc: "Create professional-looking quotations without designing from scratch. Enter the details, pick a template, and share via email or WhatsApp.",
                list: ["Fill in basic policy information", "Choose from pre-made templates", "Add your branding (logo, contact details)", "Generate PDF instantly", "Track who opened your quotes"]
              },
              {
                id: "3",
                title: "Policy Records",
                icon: FolderOpen,
                desc: "Maintain a digital record of all policies you've sold. Never lose track of renewal dates or policy documents again.",
                list: ["Store policy details and documents", "Get alerts before renewals", "See client's complete policy portfolio", "Search by policy number, name, or type", "Link multiple policies to one family"]
              },
              {
                id: "4",
                title: "Client Profiles",
                icon: Users,
                desc: "Build a complete picture of each client over time. Record their needs, preferences, and interaction history.",
                list: ["Create detailed contact records", "Track all conversations", "Note family members and their coverage", "Set birthday reminders", "View entire relationship timeline"]
              },
              {
                id: "5",
                title: "Basic Analytics",
                icon: BarChart3,
                desc: "Understand your business with simple, clear numbers. No complex charts - just the insights you actually need.",
                list: ["See monthly sales trends", "Track conversion rates", "Monitor policy renewals", "Identify top-performing products", "Spot patterns in your business"]
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className={`p-10 rounded-[32px] border border-gray-200/60 shadow-sm hover:shadow-xl transition-all duration-300 bg-white ${index === 4 ? 'lg:col-span-2' : ''}`}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-[#111111] text-white p-3 rounded-2xl">
                      <Icon size={28} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl font-bold">{feature.id}. {feature.title}</h3>
                  </div>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {feature.desc}
                  </p>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">What you can do:</h4>
                    <ul className="space-y-3">
                      {feature.list.map((item, i) => (
                        <li key={i} className="flex items-start gap-3 text-gray-600">
                          <Check className="mt-1 text-black shrink-0" size={18} strokeWidth={2.5} />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 3: Features Coming Next (Version 2.0)
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="bg-[#111111] text-white p-12 md:p-20 rounded-[40px] shadow-2xl relative overflow-hidden"
        >
          {/* Futuristic background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>

          <motion.div variants={fadeUp} className="relative z-10 mb-16 text-center">
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight leading-tight mb-4">
              Features Coming Next
            </h2>
            <div className="text-xl text-gray-400 font-medium">(Version 2.0)</div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {[
              { title: "Smart Reminders", desc: "Automated notifications for follow-ups, renewals, and important dates.", icon: Bell },
              { title: "WhatsApp Integration", desc: "Send quotes and updates directly through WhatsApp Business.", icon: MessageCircle },
              { title: "Commission Tracker", desc: "Calculate and track commissions across different insurance companies.", icon: Calculator },
              { title: "Mobile App", desc: "Native apps for iOS and Android for on-the-go access.", icon: Smartphone },
              { title: "Team Collaboration", desc: "Share leads, assign tasks, and work together seamlessly.", icon: Users2 },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  whileHover={{ scale: 1.03, backgroundColor: "rgba(255,255,255,0.1)" }}
                  className="bg-white/5 border border-white/10 p-8 rounded-[24px] backdrop-blur-md transition-all duration-300"
                >
                  <Icon className="mb-5 text-gray-300" size={28} strokeWidth={1.5} />
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 4: Technical Approach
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
              Technical Approach
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: "Cloud Infrastructure", 
                desc: "Your data lives securely in cloud servers, accessible whenever you need it. We handle backups, security, and maintenance so you don't have to.",
                icon: Cloud
              },
              { 
                title: "Progressive Development", 
                desc: "We're building feature by feature, testing thoroughly before moving forward. This means stable software that actually works.",
                icon: Rocket
              },
              { 
                title: "Open to Integration", 
                desc: "Our platform is designed to eventually connect with insurance company systems, accounting software, and other tools you use.",
                icon: Link
              },
              { 
                title: "Data Security", 
                desc: "All information is encrypted during transmission and storage. We follow industry standards for protecting sensitive data.",
                icon: ShieldCheck
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={index}
                  variants={fadeUp}
                  className="flex flex-col sm:flex-row gap-6 bg-[#F3F4F6] p-8 rounded-[32px] border border-gray-200/50 hover:border-gray-300 transition-colors duration-300"
                >
                  <motion.div 
                    variants={floatAnimation} 
                    initial="initial" 
                    animate="animate"
                    className="bg-white p-4 rounded-2xl shadow-sm h-fit shrink-0 border border-gray-100"
                  >
                    <Icon size={32} className="text-[#111111]" strokeWidth={1.5} />
                  </motion.div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Platform;