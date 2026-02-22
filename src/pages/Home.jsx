import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ThreeScene from '../components/ThreeScene';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const bestSellers = products.slice(0, 3); // Just taking first 3 as best sellers

    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative min-h-[80vh] flex items-center bg-herbal-green text-warm-white overflow-hidden py-20 md:py-0">
                <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="space-y-6"
                    >
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-tight">
                            Pure Herbal Care for <br />
                            <span className="text-sand-beige italic">Naturally Beautiful</span> <br />
                            Hair & Skin
                        </h1>
                        <p className="text-lg md:text-xl text-gray-200 max-w-lg">
                            Handmade with love and 100% natural ingredients. Experience the purity of neem, amla, and organic oils.
                        </p>
                        <Link to="/products" className="inline-block px-8 py-4 bg-sand-beige text-herbal-green font-bold text-lg rounded-full hover:bg-white transition-colors shadow-lg">
                            Explore Products
                        </Link>
                    </motion.div>

                    <div className="h-[300px] md:h-[400px] w-full hidden md:block">
                        {/* 3D Scene Container */}
                        <ThreeScene />
                    </div>
                </div>

                {/* Decorative Background Elements */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-herbal-light rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
                <div className="absolute top-20 right-20 w-96 h-96 bg-sand-beige rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
            </section>

            {/* Best Sellers Section */}
            <section className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-serif font-bold text-herbal-green mb-4">Our Best Sellers</h2>
                    <p className="text-gray-600">Loved by nature, trusted by you.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {bestSellers.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </section>

            {/* Why MM Herbal Section */}
            <section className="bg-herbal-light/10 py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="space-y-6">
                            <h2 className="text-4xl font-serif font-bold text-herbal-green">Why Choose MM Herbal?</h2>
                            <ul className="space-y-4 text-lg">
                                <li className="flex items-center gap-3">
                                    <span className="w-3 h-3 bg-herbal-green rounded-full"></span>
                                    100% Homemade & Chemical-Free
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-3 h-3 bg-herbal-green rounded-full"></span>
                                    Authentic Ayurvedic Ingredients
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-3 h-3 bg-herbal-green rounded-full"></span>
                                    Cruelty-Free & Eco-Friendly
                                </li>
                                <li className="flex items-center gap-3">
                                    <span className="w-3 h-3 bg-herbal-green rounded-full"></span>
                                    Safe for All Skin Types
                                </li>
                            </ul>
                        </div>
                        <div className="bg-herbal-green rounded-2xl p-6 md:p-8 text-warm-white flex items-center justify-center min-h-[16rem] shadow-xl">
                            <span className="text-lg md:text-xl italic text-center">"Nature holds the key to our aesthetic, intellectual, cognitive and even spiritual satisfaction."</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Ingredients Highlight */}
            <section className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-serif font-bold text-herbal-green mb-12">Powered by Nature</h2>
                <div className="flex flex-wrap justify-center gap-8">
                    {['Neem', 'Amla', 'Reetha', 'Shikakai', 'Aloe Vera'].map((item) => (
                        <div key={item} className="w-32 h-32 rounded-full border-2 border-herbal-green flex items-center justify-center text-herbal-green font-bold text-lg hover:bg-herbal-green hover:text-white transition-colors cursor-default">
                            {item}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
