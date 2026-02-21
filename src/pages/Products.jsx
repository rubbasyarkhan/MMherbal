import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const categories = ["All", ...new Set(products.map(p => p.category))];
    const filteredProducts = selectedCategory === "All"
        ? products
        : products.filter(p => p.category === selectedCategory);

    return (
        <div className="container mx-auto px-4 py-10 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <h1 className="text-4xl md:text-5xl font-serif font-bold text-herbal-green mb-4">Our Natural Collection</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">Explore our range of handmade soaps, shampoos, and hair sprays. Crafted with care for your well-being.</p>
            </motion.div>

            {/* Filters */}
            <div className="flex justify-center flex-wrap gap-4 mb-16">
                {categories.map((category) => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${selectedCategory === category
                            ? "bg-herbal-green text-white shadow-lg"
                            : "bg-white text-gray-600 hover:bg-gray-100 hover:text-herbal-green border border-gray-200"
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No products found in this category.
                </div>
            )}
        </div>
    );
};

export default Products;
