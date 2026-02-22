import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="pb-20">
            {/* Hero Section */}
            <section className="bg-herbal-green py-20 text-warm-white text-center">
                <div className="container mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif font-bold mb-6"
                    >
                        Our Story
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl max-w-3xl mx-auto text-gray-200"
                    >
                        MM Herbal was born from a passion for nature's healing power and the timeless wisdom of Ayurveda.
                    </motion.p>
                </div>
            </section>

            {/* Content Sections */}
            <section className="container mx-auto px-4 py-12 space-y-16 md:space-y-24">
                {/* Mission */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-herbal-green">Our Mission</h2>
                        <p className="text-lg text-gray-700 leading-relaxed">
                            At MM Herbal, our mission is simple: to bring the purest, most effective herbal care to your doorstep. We believe that nature provides everything we need for healthy hair and radiant skin. Our products are handcrafted in small batches to ensure the highest quality and potency.
                        </p>
                    </div>
                    <div className="bg-sand-beige h-64 rounded-2xl flex items-center justify-center p-8 overflow-hidden shadow-inner">
                        <span className="text-6xl text-herbal-green opacity-20 font-serif italic">Pure & Honest</span>
                    </div>
                </div>

                {/* Values */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center md:flex-row-reverse">
                    <div className="md:order-2 space-y-6">
                        <h2 className="text-3xl font-serif font-bold text-herbal-green">Our Values</h2>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <span className="font-bold text-herbal-green text-xl">01.</span>
                                <div>
                                    <p className="font-bold">100% Natural</p>
                                    <p className="text-gray-600">No synthetic fragrances, parabens, or sulfates. Ever.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="font-bold text-herbal-green text-xl">02.</span>
                                <div>
                                    <p className="font-bold">Handcrafted with Love</p>
                                    <p className="text-gray-600">Every bottle is prepared with care to preserve the essence of the ingredients.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="font-bold text-herbal-green text-xl">03.</span>
                                <div>
                                    <p className="font-bold">Sustainable Roots</p>
                                    <p className="text-gray-600">We source our ingredients ethically and use eco-friendly packaging.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="md:order-1 bg-herbal-light/10 h-64 rounded-2xl flex items-center justify-center p-8 shadow-sm">
                        <div className="text-center space-y-2">
                            <p className="text-4xl font-serif text-herbal-green underline decoration-sand-beige">Authentic</p>
                            <p className="text-4xl font-serif text-herbal-green">Ayurveda</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-sand-beige/30 py-16">
                <div className="container mx-auto px-4 text-center space-y-8">
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-herbal-green">Ready to embrace nature?</h2>
                    <p className="text-lg text-gray-700 max-w-2xl mx-auto">
                        Join thousands of happy customers who have switched to a chemical-free lifestyle with MM Herbal.
                    </p>
                    <button className="px-10 py-4 bg-herbal-green text-white font-bold rounded-full hover:bg-herbal-light transition-all transform hover:scale-105 shadow-xl">
                        Shop Our Collection
                    </button>
                </div>
            </section>
        </div>
    );
};

export default About;
