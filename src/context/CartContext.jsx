import { createContext, useContext, useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { doc, setDoc, onSnapshot } from 'firebase/firestore';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    console.log("CartProvider initializing...");
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Initialize Auth and anonymous sign-in
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                signInAnonymously(auth).catch((error) => {
                    console.error("Error signing in anonymously:", error);
                });
            }
        });
        return () => unsubscribe();
    }, []);

    // Sync with Firestore
    useEffect(() => {
        if (!user) return;

        const cartRef = doc(db, 'carts', user.uid);
        const unsubscribe = onSnapshot(cartRef, (doc) => {
            if (doc.exists()) {
                setCart(doc.data().items || []);
            } else {
                setCart([]);
            }
            setLoading(false);
        }, (error) => {
            console.error("Error in cart snapshot:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, [user]);

    const saveCartToFirestore = async (newCart) => {
        if (!user) return;
        const cartRef = doc(db, 'carts', user.uid);
        await setDoc(cartRef, { items: newCart, updatedAt: new Date() }, { merge: true });
    };

    const addToCart = async (product) => {
        const existingItem = cart.find((item) => item.id === product.id);
        let newCart;
        if (existingItem) {
            newCart = cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
        } else {
            newCart = [...cart, { ...product, quantity: 1 }];
        }
        setCart(newCart); // Optimistic update
        await saveCartToFirestore(newCart);
    };

    const removeFromCart = async (productId) => {
        const newCart = cart.filter((item) => item.id !== productId);
        setCart(newCart); // Optimistic update
        await saveCartToFirestore(newCart);
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity < 1) return;
        const newCart = cart.map((item) =>
            item.id === productId ? { ...item, quantity } : item
        );
        setCart(newCart); // Optimistic update
        await saveCartToFirestore(newCart);
    };

    const clearCart = async () => {
        setCart([]); // Optimistic update
        if (user) {
            const cartRef = doc(db, 'carts', user.uid);
            await setDoc(cartRef, { items: [] }, { merge: true });
        }
    };

    const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider
            value={{
                cart,
                loading,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                cartTotal,
                cartCount,
                user
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
