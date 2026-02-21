import React from 'react';
import { Instagram, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-earthy-brown text-warm-white py-12">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Brand */}
                <div>
                    <h3 className="text-2xl font-serif font-bold mb-4">MM Herbal Products</h3>
                    <p className="text-gray-300">Pure, handmade herbal care for your natural beauty.</p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-xl font-bold mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><a href="/products" className="hover:text-sand-beige">Shop</a></li>
                        <li><a href="/about" className="hover:text-sand-beige">About Us</a></li>
                        <li><a href="/contact" className="hover:text-sand-beige">Contact</a></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-xl font-bold mb-4">Connect</h4>
                    <div className="flex space-x-4 mb-4">
                        <a href="#" className="hover:text-herbal-green p-2 bg-white/10 rounded-full transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-herbal-green p-2 bg-white/10 rounded-full transition-colors"><Phone size={20} /></a>
                    </div>
                </div>
            </div>
            <div className="text-center mt-8 pt-8 border-t border-white/10 text-sm text-gray-400">
                © {new Date().getFullYear()} MM Herbal Products. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
