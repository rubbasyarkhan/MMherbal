import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Menu, X, User, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import Logo from '../assets/mmherballogo.png';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartCount, user } = useCart();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    const UserAvatar = () => {
        if (!user) return null;
        const initial = user.displayName ? user.displayName[0] : user.email[0];
        return (
            <div className="w-8 h-8 rounded-full bg-sand-beige text-green-800 flex items-center justify-center font-bold text-sm uppercase shadow-inner">
                {initial}
            </div>
        );
    };

    return (
        <nav className="bg-green-800 text-white shadow-lg sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <img
                        src={Logo}
                        alt="MM Herbal Logo"
                        className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
                    />
                    <span className="text-xl md:text-2xl font-display font-bold tracking-tight">
                        <span className="text-sand-beige">MM</span> Herbal
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-8 items-center font-medium">
                    <Link to="/" className="hover:text-sand-beige transition">Home</Link>
                    <Link to="/products" className="hover:text-sand-beige transition">Products</Link>
                    <Link to="/about" className="hover:text-sand-beige transition">About</Link>
                    <Link to="/contact" className="hover:text-sand-beige transition">Contact</Link>
                </div>

                {/* Icons & Auth */}
                <div className="hidden md:flex items-center space-x-6">
                    <Link to="/cart" className="hover:text-sand-beige transition relative p-2">
                        <ShoppingBag size={22} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center shadow-sm">
                                {cartCount}
                            </span>
                        )}
                    </Link>

                    {user ? (
                        <div className="flex items-center gap-4 pl-4 border-l border-green-700">
                            <UserAvatar />
                            <button
                                onClick={handleLogout}
                                className="hover:text-sand-beige transition flex items-center gap-1 text-sm font-semibold"
                                title="Log Out"
                            >
                                <LogOut size={18} />
                            </button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-4 pl-4 border-l border-green-700 font-semibold text-sm">
                            <Link to="/login" className="hover:text-sand-beige">Log In</Link>
                            <Link to="/signup" className="bg-sand-beige text-green-900 px-4 py-1.5 rounded-full hover:bg-white transition">Sign Up</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-4 md:hidden">
                    <Link to="/cart" className="relative p-2">
                        <ShoppingBag size={24} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                                {cartCount}
                            </span>
                        )}
                    </Link>
                    <button onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-green-900/95 backdrop-blur-md border-t border-green-800 py-6 px-4 space-y-6 flex flex-col items-center">
                    <Link to="/" className="text-lg hover:text-sand-beige" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/products" className="text-lg hover:text-sand-beige" onClick={() => setIsOpen(false)}>Products</Link>
                    <Link to="/about" className="text-lg hover:text-sand-beige" onClick={() => setIsOpen(false)}>About</Link>
                    <Link to="/contact" className="text-lg hover:text-sand-beige" onClick={() => setIsOpen(false)}>Contact</Link>

                    <div className="w-full pt-6 border-t border-green-800 flex flex-col items-center gap-4">
                        {user ? (
                            <>
                                <div className="flex items-center gap-3">
                                    <UserAvatar />
                                    <span className="font-semibold">{user.displayName || user.email}</span>
                                </div>
                                <button
                                    onClick={() => { handleLogout(); setIsOpen(false); }}
                                    className="text-red-400 font-bold flex items-center gap-2"
                                >
                                    <LogOut size={20} /> Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="text-lg" onClick={() => setIsOpen(false)}>Log In</Link>
                                <Link
                                    to="/signup"
                                    className="w-full text-center bg-sand-beige text-green-900 py-3 rounded-xl font-bold"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Sign Up Free
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
