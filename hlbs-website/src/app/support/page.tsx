"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    ShieldCheck,
    Phone,
    Mail,
    MessageCircle,
    Clock,
    CheckCircle,
    Send,
    HelpCircle,
    ChevronDown,
} from "lucide-react";

const faqs = [
    { q: "How do I claim warranty?", a: "Contact our toll-free number 1800 270 1244 or email sales@hlbstech.com with your product serial number." },
    { q: "Where can I download drivers?", a: "Visit our Downloads page for the latest drivers and datasheets for all HLBS products." },
    { q: "Do you offer bulk/institutional pricing?", a: "Yes, we offer special pricing for government, education, and enterprise bulk orders. Contact our sales team." },
    { q: "What is the delivery timeline?", a: "Standard products ship within 7-10 business days. Custom configurations may take 2-3 weeks." },
    { q: "Do you ship across India?", a: "Yes, we provide pan-India delivery and support from our Bhopal headquarters." },
];

export default function SupportPage() {
    const [complaintSubmitted, setComplaintSubmitted] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main>
            <Navbar />

            {/* Hero */}
            <section className="bg-hero-gradient py-20 lg:py-28 relative overflow-hidden">
                <div className="absolute inset-0 mesh-bg" />
                <div className="absolute inset-0 particles-bg" />
                <div className="absolute inset-0 pointer-events-none">
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 10, repeat: Infinity }}
                        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-cyan/[0.04] rounded-full blur-3xl"
                    />
                </div>
                <div className="container-max px-4 sm:px-6 lg:px-8 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center"
                    >
                        <p className="section-label justify-center">Support</p>
                        <h1 className="heading-xl text-white mb-5 text-shadow">
                            We&#39;re Here to <span className="gradient-text">Help</span>
                        </h1>
                        <p className="text-lg text-slate-light max-w-2xl mx-auto">
                            World-class support for all HLBS products. Warranty information,
                            driver downloads, and technical assistance.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Support Options */}
            <section className="relative -mt-12 z-10 px-4 sm:px-6 lg:px-8">
                <div className="container-max">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { icon: Phone, label: "Toll Free", value: "1800 270 1244", href: "tel:18002701244", color: "text-cyan", bg: "bg-cyan/10" },
                            { icon: Mail, label: "Email Support", value: "sales@hlbstech.com", href: "mailto:sales@hlbstech.com", color: "text-saffron", bg: "bg-saffron/10" },
                            { icon: MessageCircle, label: "WhatsApp", value: "+91 98265 27444", href: "https://wa.me/919826527444", color: "text-green-500", bg: "bg-green-500/10" },
                            { icon: Clock, label: "Support Hours", value: "Mon-Sat: 9AM-6PM", href: null, color: "text-cyan", bg: "bg-cyan/10" },
                        ].map((item, i) => (
                            <motion.div
                                key={item.label}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100/50 group"
                            >
                                <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                    <item.icon size={24} className={item.color} />
                                </div>
                                <p className="text-xs text-slate uppercase tracking-wider mb-1 font-semibold">{item.label}</p>
                                {item.href ? (
                                    <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm font-heading font-bold text-navy hover:text-cyan transition-colors">
                                        {item.value}
                                    </a>
                                ) : (
                                    <p className="text-sm font-heading font-bold text-navy">{item.value}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Warranty + FAQ */}
            <section className="section-padding bg-offwhite" id="warranty">
                <div className="container-max">
                    <div className="grid lg:grid-cols-2 gap-10">
                        {/* Warranty */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-sm h-full border border-gray-100/50">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-cyan/10 flex items-center justify-center">
                                        <ShieldCheck size={24} className="text-cyan" />
                                    </div>
                                    <h2 className="heading-md text-navy">Warranty Information</h2>
                                </div>

                                <div className="space-y-3">
                                    {[
                                        { title: "Standard Warranty", desc: "3-year on-site OEM warranty on all HLBS products" },
                                        { title: "Coverage", desc: "Covers manufacturing defects in materials and workmanship" },
                                        { title: "On-Site Support", desc: "Trained technicians available for on-site service across India" },
                                        { title: "Extended Warranty", desc: "Extended warranty options available — contact sales for details" },
                                        { title: "Parts Availability", desc: "Genuine spare parts guaranteed for 5+ years" },
                                    ].map((item) => (
                                        <div key={item.title} className="flex items-start gap-3 p-4 bg-gray-50/80 rounded-xl hover:bg-gray-50 transition-colors border border-gray-100/50 group">
                                            <div className="w-7 h-7 rounded-lg bg-cyan/10 group-hover:bg-cyan/20 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors">
                                                <CheckCircle size={14} className="text-cyan" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-heading font-bold text-navy">{item.title}</p>
                                                <p className="text-xs text-slate mt-0.5">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* FAQ Accordion */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="bg-white rounded-2xl p-8 shadow-sm h-full border border-gray-100/50">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-saffron/10 flex items-center justify-center">
                                        <HelpCircle size={24} className="text-saffron" />
                                    </div>
                                    <h2 className="heading-md text-navy">FAQ</h2>
                                </div>

                                <div className="space-y-3">
                                    {faqs.map((item, i) => (
                                        <div key={item.q} className="rounded-xl border border-gray-100/80 overflow-hidden">
                                            <button
                                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                                className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50/50 transition-colors"
                                            >
                                                <span className="text-sm font-heading font-semibold text-navy pr-4">{item.q}</span>
                                                <ChevronDown
                                                    size={16}
                                                    className={`text-slate/40 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180" : ""}`}
                                                />
                                            </button>
                                            <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                                                <p className="text-xs text-slate leading-relaxed px-4 pb-4">{item.a}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Complaint Form */}
            <section className="section-padding bg-white" id="complaint">
                <div className="container-max max-w-2xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <p className="section-label justify-center">Complaint Register</p>
                        <h2 className="heading-lg text-navy mb-4">
                            Register a <span className="gradient-text">Complaint</span>
                        </h2>
                        <p className="text-body">
                            Having an issue with your HLBS product? Submit a complaint and our
                            team will respond within 24 hours.
                        </p>
                    </motion.div>

                    <div className="bg-gray-50/80 rounded-2xl p-8 border border-gray-100/50">
                        {complaintSubmitted ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12"
                            >
                                <div className="w-20 h-20 rounded-2xl bg-cyan/10 flex items-center justify-center mx-auto mb-5">
                                    <CheckCircle size={40} className="text-cyan" />
                                </div>
                                <h3 className="heading-sm text-navy mb-2">Complaint Registered!</h3>
                                <p className="text-slate text-sm">Our support team will contact you within 24 hours.</p>
                            </motion.div>
                        ) : (
                            <form
                                onSubmit={(e) => { e.preventDefault(); setComplaintSubmitted(true); }}
                                className="space-y-5"
                            >
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <input type="text" required placeholder="Your Name" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm" />
                                    <input type="email" required placeholder="Email Address" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm" />
                                </div>
                                <div className="grid sm:grid-cols-2 gap-5">
                                    <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm" />
                                    <input type="text" placeholder="Product Serial Number" className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all text-sm" />
                                </div>
                                <textarea required rows={4} placeholder="Describe your issue..." className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-white text-navy placeholder:text-slate/40 focus:outline-none focus:ring-2 focus:ring-cyan/30 focus:border-cyan/30 transition-all resize-none text-sm" />
                                <button type="submit" className="btn-primary group">
                                    <Send size={16} className="mr-2" />
                                    Submit Complaint
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
