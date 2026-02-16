import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ChevronDown,
  Info,
  ShieldCheck,
  CreditCard,
  Settings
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
    transition: { staggerChildren: 0.1 }
  }
};

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const faqData = [
    {
      category: "About IMFQUICKIN",
      icon: Info,
      questions: [
        { q: "How new are you?", a: "We incorporated in January 2026 and launched our beta in [Month 2026]. We're genuinely new, which means you can help shape what we become." },
        { q: "Will you be around long-term?", a: "We're building for sustainability, not quick exits. Our goal is steady growth and lasting impact, not hype and burn." },
        { q: "Who's behind this?", a: "A small team of developers and insurance tech enthusiasts based in Delhi. We're building this full-time with our own resources." }
      ]
    },
    {
      category: "About the Platform",
      icon: Settings,
      questions: [
        { q: "Is it ready to use?", a: "Core features are working and being used by beta testers. Some advanced features are still in development. We're transparent about what's ready and what's coming." },
        { q: "What if something breaks?", a: "We maintain backups and can restore data quickly. We also communicate clearly when issues occur and what we're doing about them." },
        { q: "Can I suggest features?", a: "Absolutely! Many of our current features came from user suggestions. We can't promise to build everything, but we listen to all ideas." },
        { q: "Is my data safe?", a: "We use encryption, secure servers, and regular backups. We're also working toward formal security certifications. Your data is never shared or sold." }
      ]
    },
    {
      category: "About Pricing",
      icon: CreditCard,
      questions: [
        { q: "Why is the beta free?", a: "We need feedback to build something truly useful. Free access is our way of thanking early users for their time and input." },
        { q: "Will prices go up?", a: "Probably, as we add more features. But we'll notify existing users 60 days before changes and honor our early adopter guarantee." },
        { q: "Any setup fees or hidden charges?", a: "No. The monthly fee is all you pay. What you see is what you get." }
      ]
    },
    {
      category: "Technical Questions",
      icon: ShieldCheck,
      questions: [
        { q: "Do I need to install anything?", a: "No. It runs in your web browser. Just go to imfquickin.in and log in." },
        { q: "What about mobile?", a: "The website works on mobile browsers. We're building native apps later in 2026." },
        { q: "Can I export my data?", a: "Yes, anytime. Your data belongs to you." },
        { q: "Internet connection required?", a: "Yes, since it's cloud-based. We're exploring offline capabilities for the mobile app." }
      ]
    }
  ];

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
          <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
            <MessageSquare size={16} /> CONTACT PAGE
          </div>
          <h2 className="text-2xl md:text-3xl text-gray-500 font-medium mb-4">
            Let's Talk
          </h2>
          <h1 className="text-5xl md:text-[5rem] font-bold tracking-tight mb-8 leading-[1.05]">
            We Actually Read and <br className="hidden md:block" /> Respond to Every Message
          </h1>
        </motion.section>

        {/* ==========================================
            SECTION 2: Contact Form & Info Grid
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col lg:flex-row gap-10"
        >
          {/* Left: Quick Contact Form (Dark Futuristic Theme) */}
          <motion.div variants={fadeUp} className="lg:w-1/2 bg-[#111111] text-white p-10 md:p-14 rounded-[40px] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <h2 className="text-3xl font-bold mb-8 relative z-10">Quick Contact Form</h2>
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6 relative z-10"
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Your Name:*</label>
                    <input required type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-white/30 transition-colors" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Email Address:*</label>
                      <input required type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-white/30 transition-colors" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-400">Phone Number:</label>
                      <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-white/30 transition-colors" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">I'm interested in:</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-white/30 transition-colors appearance-none cursor-pointer">
                      <option className="bg-[#111111] text-white">Joining beta program</option>
                      <option className="bg-[#111111] text-white">Scheduling a demo</option>
                      <option className="bg-[#111111] text-white">Partnership opportunities</option>
                      <option className="bg-[#111111] text-white">Just saying hello</option>
                      <option className="bg-[#111111] text-white">Providing feedback</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Message:*</label>
                    <textarea required rows="4" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-white/30 transition-colors resize-none"></textarea>
                  </div>

                  <button type="submit" className="w-full bg-white text-black font-semibold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors mt-4 shadow-lg">
                    Send Message <Send size={18} />
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4 py-20 relative z-10"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.1 }}
                  >
                    <CheckCircle2 size={80} className="text-green-400" />
                  </motion.div>
                  <h3 className="text-3xl font-bold text-white">Message Sent</h3>
                  <p className="text-gray-400 text-lg">We will get back to you soon.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Right: Info Cards */}
          <motion.div variants={staggerContainer} className="lg:w-1/2 space-y-6">
            
            {/* Get in Touch */}
            <motion.div variants={fadeUp} className="bg-white p-10 rounded-[40px] border border-gray-200 shadow-sm">
              <h2 className="text-3xl font-bold mb-8">Get in Touch</h2>
              <div className="space-y-6">
                <div className="pb-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">General Inquiries:</h3>
                  <p className="text-gray-600 flex items-center gap-2 mb-1"><Mail size={16}/> Email: hello@imfquickin.in</p>
                  <p className="text-gray-600 flex items-center gap-2"><Phone size={16}/> Phone: +91 [Your Number]</p>
                </div>
                <div className="pb-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">Technical Support:</h3>
                  <p className="text-gray-600 flex items-center gap-2 mb-1"><Mail size={16}/> Email: support@imfquickin.in</p>
                  <p className="text-gray-500 text-sm">Response time: Within 24 hours on business days</p>
                </div>
                <div className="pb-4 border-b border-gray-100">
                  <h3 className="font-semibold text-gray-900 mb-1">Beta Program:</h3>
                  <p className="text-gray-600 flex items-center gap-2 mb-1"><Mail size={16}/> Email: beta@imfquickin.in</p>
                  <p className="text-gray-500 text-sm">Tell us about your practice and why you're interested</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Partnership & Integration:</h3>
                  <p className="text-gray-600 flex items-center gap-2"><Mail size={16}/> Email: partnerships@imfquickin.in</p>
                </div>
              </div>
            </motion.div>

            {/* Office Location */}
            <motion.div variants={fadeUp} className="bg-[#F8F9FA] p-10 rounded-[40px] border border-gray-200/60 shadow-sm">
              <h2 className="text-3xl font-bold mb-8">Office Location</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">IMFQUICKIN (IMF PRIVATE LIMITED)</h3>
                  <div className="flex items-start gap-3 text-gray-600">
                    <MapPin size={20} className="mt-1 shrink-0 text-gray-400" />
                    <p className="leading-relaxed">
                      H. No. E-166, 1st Floor, Block-E <br/>
                      Naraina Vihar, Naraina Village <br/>
                      South West Delhi, New Delhi <br/>
                      Delhi, India - 110028
                    </p>
                  </div>
                </div>
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Clock size={18} /> Working Hours:
                  </h3>
                  <ul className="space-y-2 text-gray-600">
                    <li className="flex justify-between"><span>Monday - Friday:</span> <span>10:00 AM - 6:00 PM IST</span></li>
                    <li className="flex justify-between"><span>Saturday:</span> <span>11:00 AM - 3:00 PM IST</span></li>
                    <li className="flex justify-between"><span>Sunday:</span> <span className="text-gray-400 font-medium">Closed</span></li>
                  </ul>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </motion.section>

        {/* ==========================================
            SECTION 3: What to Expect
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="w-full"
        >
          <motion.div variants={fadeUp} className="mb-12 text-center">
            <h2 className="text-4xl font-bold tracking-tight">What to Expect</h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: "For Beta Applications:", desc: "We'll review and respond within 3 business days." },
              { title: "For Support Questions:", desc: "Initial response within 24 hours. We're a small team, so we appreciate your patience." },
              { title: "For Feature Requests:", desc: "We track every request and update you when we implement it." },
              { title: "For General Inquiries:", desc: "You'll hear back within 2 business days." }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white p-8 rounded-[24px] border border-gray-200 hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ==========================================
            SECTION 4: FAQ
        ========================================== */}
        <motion.section 
          initial="hidden" 
          whileInView="visible" 
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="w-full"
        >
          <div className="text-center mb-16">
            <div className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-4">
              🎯 FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="text-4xl md:text-[3.5rem] font-bold tracking-tight">Got Questions?</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {faqData.map((category, catIndex) => {
              const Icon = category.icon;
              return (
                <div key={catIndex} className="space-y-6">
                  <div className="flex items-center gap-3 mb-6 pb-2 border-b border-gray-200">
                    <Icon className="text-gray-400" size={24} />
                    <h3 className="text-2xl font-bold text-gray-900">{category.category}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {category.questions.map((faq, faqIndex) => {
                      const index = `${catIndex}-${faqIndex}`;
                      const isOpen = activeFaq === index;
                      
                      return (
                        <div 
                          key={faqIndex} 
                          className={`border ${isOpen ? 'border-black' : 'border-gray-200'} rounded-2xl overflow-hidden transition-colors duration-300 bg-white`}
                        >
                          <button 
                            onClick={() => toggleFaq(index)}
                            className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                          >
                            <span className="font-semibold text-lg pr-4">{faq.q}</span>
                            <ChevronDown 
                              className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-black' : 'text-gray-400'}`} 
                            />
                          </button>
                          <AnimatePresence>
                            {isOpen && (
                              <motion.div 
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                className="px-6 pb-5"
                              >
                                <p className="text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                                  {faq.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

      </div>
    </div>
  );
};

export default Contact;