import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { sendOrderEmail } from '../utils/emailService';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: ''
    });
    const [loading, setLoading] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    // Redirect if cart is empty and not ordered
    useEffect(() => {
        if (cart.length === 0 && !orderPlaced) {
            navigate('/cart');
        }
    }, [cart, orderPlaced, navigate]);

    if (cart.length === 0 && !orderPlaced) {
        return null;
    }

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Save order to Firestore
            const orderData = {
                customer: formData,
                items: cart,
                total: cartTotal,
                status: 'pending',
                paymentMethod: 'COD',
                createdAt: serverTimestamp()
            };

            await addDoc(collection(db, 'orders'), orderData);

            // 2. Send Email Notification (Non-blocking)
            try {
                await sendOrderEmail(orderData);
            } catch (emailError) {
                console.warn("Order saved but email failed to send:", emailError);
            }

            // 3. Clear Cart
            await clearCart();
            setOrderPlaced(true);
        } catch (error) {
            console.error("Error placing order: ", error);
            alert("Failed to place order. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen pt-24 px-4 flex items-center justify-center bg-stone-50">
                <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-stone-800 mb-2">Order Placed Successfully!</h2>
                    <p className="text-stone-600 mb-8">
                        Thank you for your order, {formData.name}. We will contact you shortly to confirm.
                    </p>

                    <a
                        href="https://wa.me/91XXXXXXXXXX"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition flex items-center justify-center gap-2 mb-4"
                    >
                        <MessageCircle size={18} />
                        Chat on WhatsApp
                    </a>

                    <button
                        onClick={() => navigate('/')}
                        className="text-green-600 font-medium hover:underline"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 px-4 pb-12 bg-stone-50">
            <div className="container mx-auto max-w-4xl">
                <button
                    onClick={() => navigate('/cart')}
                    className="flex items-center gap-2 text-stone-600 hover:text-green-700 mb-8 transition"
                >
                    <ArrowLeft size={20} />
                    Back to Cart
                </button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Shipping Details Form */}
                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-xl font-semibold mb-6 text-stone-800">Shipping Details</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full border border-stone-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full border border-stone-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                    placeholder="+91 9876543210"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-stone-700 mb-1">Delivery Address</label>
                                <textarea
                                    name="address"
                                    required
                                    value={formData.address}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full border border-stone-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500 focus:outline-none"
                                    placeholder="House no, Street, City, Pincode"
                                />
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-green-700 text-white py-3 rounded-lg font-medium hover:bg-green-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? 'Placing Order...' : `Place Order (COD) - ₹${cartTotal}`}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Order Summary (Read-only) */}
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm">
                            <h2 className="text-xl font-semibold mb-4 text-stone-800">Your Order</h2>
                            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                                {cart.map((item) => (
                                    <div key={item.id} className="flex gap-4 border-b border-stone-100 pb-4 last:border-0 last:pb-0">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded bg-stone-100" />
                                        <div>
                                            <h4 className="font-medium text-stone-800">{item.name}</h4>
                                            <p className="text-sm text-stone-500">Qty: {item.quantity}</p>
                                            <p className="text-sm font-medium text-green-600">₹{item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-stone-200 mt-6 pt-4 space-y-2">
                                <div className="flex justify-between font-bold text-lg text-stone-800">
                                    <span>Total Amount</span>
                                    <span>₹{cartTotal}</span>
                                </div>
                                <p className="text-xs text-stone-500 mt-2 text-center">
                                    Payment Method: Cash on Delivery
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
