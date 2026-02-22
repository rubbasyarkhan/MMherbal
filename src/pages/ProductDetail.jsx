import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, ShoppingCart, CheckCircle } from 'lucide-react';

const ProductDetail = () => {
    const { id } = useParams();
    const { addToCart } = useCart();

    const product = products.find(p => p.id === id);

    if (!product) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
                <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
                <Link to="/products" className="text-herbal-green flex items-center gap-2 hover:underline">
                    <ArrowLeft size={20} /> Back to Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 md:py-16">
            <Link to="/products" className="inline-flex items-center gap-2 text-gray-600 hover:text-herbal-green transition-colors mb-8">
                <ArrowLeft size={20} /> Back to Collection
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                {/* Product Image */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="aspect-square bg-gray-100 rounded-3xl overflow-hidden shadow-sm"
                >
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                {/* Product Info */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col justify-center space-y-8"
                >
                    <div>
                        <span className="text-herbal-light font-bold text-xs md:text-sm tracking-widest uppercase mb-2 block">{product.category}</span>
                        <h1 className="text-3xl md:text-5xl font-serif font-bold text-herbal-green mb-4">{product.name}</h1>
                        <p className="text-3xl font-medium text-gray-800">₹{product.price}</p>
                    </div>

                    <p className="text-lg text-gray-600 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="space-y-4">
                        <div className="flex items-center gap-3 text-gray-700">
                            <CheckCircle size={20} className="text-herbal-green" />
                            <span>100% Organic & Chemical Free</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-700">
                            <CheckCircle size={20} className="text-herbal-green" />
                            <span>Handmade in Small Batches</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-700">
                            <CheckCircle size={20} className="text-herbal-green" />
                            <span>Eco-Friendly Sustainable Packaging</span>
                        </div>
                    </div>

                    <button
                        onClick={() => addToCart(product)}
                        className="w-full py-5 bg-herbal-green text-white font-bold rounded-2xl hover:bg-herbal-light transition-all transform hover:scale-[1.02] shadow-xl flex items-center justify-center gap-3"
                    >
                        <ShoppingCart size={24} /> Add to Cart
                    </button>

                    <div className="pt-8 border-t border-gray-100">
                        <p className="text-sm text-gray-500 italic">
                            *Every purchase supports local women artisans and promotes sustainable harvesting practices.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default ProductDetail;
