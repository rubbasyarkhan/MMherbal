import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount } = useCart();

    return (
        <nav className="bg-herbal-green text-white shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="text-2xl font-serif font-bold tracking-wide flex items-center gap-2">
                    MM Herbal
                    {/* You can add the logo image here later */}
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center font-medium">
                    <Link to="/" className="hover:text-sand-beige transition-colors">Home</Link>
                    <Link to="/products" className="hover:text-sand-beige transition-colors">Products</Link>
                    <Link to="/about" className="hover:text-sand-beige transition-colors">About</Link>
                    <Link to="/contact" className="hover:text-sand-beige transition-colors">Contact</Link>
                </div>

                {/* Icons */}
                <div className="hidden md:flex items-center space-x-4">
                    <Link to="/cart" className="hover:text-sand-beige transition-colors relative">
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-herbal-light py-4 px-4 space-y-4 flex flex-col items-center">
                    <Link to="/" className="hover:text-sand-beige" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/products" className="hover:text-sand-beige" onClick={() => setIsOpen(false)}>Products</Link>
                    <Link to="/about" className="hover:text-sand-beige" onClick={() => setIsOpen(false)}>About</Link>
                    <Link to="/contact" className="hover:text-sand-beige" onClick={() => setIsOpen(false)}>Contact</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
