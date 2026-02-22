import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
    const phoneNumber = "91XXXXXXXXXX"; // Fixed per user instructions to avoid hardcoding in multiple files
    const message = encodeURIComponent("Hello, I have a question about my order.");
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

    return (
        <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-[60] group flex items-center justify-center"
            aria-label="Contact us on WhatsApp"
        >
            {/* Tooltip */}
            <span className="absolute right-16 bg-stone-800 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-xl border border-stone-700">
                Chat with us
            </span>

            {/* Ripple Effect Animation */}
            <span className="absolute w-full h-full bg-green-500 rounded-full animate-ping opacity-20 group-hover:opacity-40 transition-opacity"></span>

            {/* Main Button */}
            <div className="relative bg-green-600 text-white p-4 rounded-full shadow-2xl hover:bg-green-700 hover:scale-110 transition-all duration-300 flex items-center justify-center">
                <MessageCircle size={28} className="drop-shadow-sm" />
            </div>
        </a>
    );
};

export default WhatsAppButton;
