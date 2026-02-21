import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden group"
        >
            <Link to={`/products/${product.id}`} className="block relative aspect-square overflow-hidden bg-stone-100">
                {/* Placeholder for image if not available or failed */}
                <div className="absolute inset-0 flex items-center justify-center text-stone-300">
                    No Image
                </div>
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-10"
                />
            </Link>

            <div className="p-4">
                <div className="mb-2">
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        {product.category}
                    </span>
                </div>
                <Link to={`/products/${product.id}`}>
                    <h3 className="text-lg font-semibold text-stone-800 mb-1 hover:text-green-700 transition-colors">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-stone-500 text-sm mb-4 line-clamp-2">{product.description}</p>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-xl font-bold text-stone-900">₹{product.price}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="bg-green-700 text-white p-2 rounded-lg hover:bg-green-800 transition-colors flex items-center gap-2 text-sm font-medium px-4"
                    >
                        <ShoppingCart size={18} />
                        Add
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
