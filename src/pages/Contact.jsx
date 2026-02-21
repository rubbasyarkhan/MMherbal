import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="py-12 md:py-20 container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-16"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-herbal-green mb-4">Get in Touch</h1>
                <p className="text-gray-600">Have questions about our products? We'd love to hear from you.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                {/* Contact Info */}
                <div className="space-y-8">
                    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                        <h3 className="text-2xl font-serif font-bold text-herbal-green mb-6">Contact Information</h3>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <span className="p-3 bg-herbal-light/10 text-herbal-green rounded-full"><Phone size={24} /></span>
                                <div>
                                    <p className="font-bold text-gray-800">Phone & WhatsApp</p>
                                    <p className="text-gray-600">+91 98765 43210</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="p-3 bg-herbal-light/10 text-herbal-green rounded-full"><Mail size={24} /></span>
                                <div>
                                    <p className="font-bold text-gray-800">Email</p>
                                    <p className="text-gray-600">hello@mmherbal.com</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <span className="p-3 bg-herbal-light/10 text-herbal-green rounded-full"><Instagram size={24} /></span>
                                <div>
                                    <p className="font-bold text-gray-800">Instagram</p>
                                    <p className="text-gray-600">@mmherbalproducts</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://wa.me/919876543210?text=Hi,%20I'm%20interested%20in%20your%20herbal%20products!"
                        target="_blank"
                        rel="noreferrer"
                        className="block w-full py-4 bg-[#25D366] text-white font-bold text-center rounded-xl hover:bg-[#20bd5a] transition-colors shadow-lg flex items-center justify-center gap-2"
                    >
                        <MessageCircle size={24} /> Chat on WhatsApp
                    </a>
                </div>

                {/* Contact Form */}
                <form className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Name</label>
                        <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-herbal-green/50 bg-gray-50" placeholder="Your Name" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Email</label>
                        <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-herbal-green/50 bg-gray-50" placeholder="your@email.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                        <textarea rows="4" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-herbal-green/50 bg-gray-50" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="submit" className="w-full py-4 bg-herbal-green text-white font-bold rounded-xl hover:bg-herbal-light transition-colors">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Contact;
