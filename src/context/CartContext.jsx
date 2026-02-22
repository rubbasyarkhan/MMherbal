import { createContext, useContext, useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { doc, setDoc, getDoc, onSnapshot, collection, writeBatch } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 1. Listen for Auth State Changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
            setUser(currentUser);
            if (!currentUser) {
                // If logged out, load from localStorage
                const localData = localStorage.getItem('mmherbal_cart');
                setCart(localData ? JSON.parse(localData) : []);
                setLoading(false);
            }
        });
        return () => unsubscribe();
    }, []);

    // 2. Sync with Firestore or localStorage based on Auth State
    useEffect(() => {
        let unsubscribe = () => { };

        if (user) {
            setLoading(true);
            // Listen to subcollection: users/{uid}/cart
            const cartRef = collection(db, 'users', user.uid, 'cart');
            unsubscribe = onSnapshot(cartRef, (snapshot) => {
                const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setCart(items);
                setLoading(false);
            }, (error) => {
                console.error("Firestore Cart Error:", error);
                setLoading(false);
            });
        }

        return () => unsubscribe();
    }, [user]);

    // 3. Lossless Merge Logic (Guest -> User)
    const mergeGuestCart = async (uid) => {
        const localData = localStorage.getItem('mmherbal_cart');
        if (!localData) return;

        const guestItems = JSON.parse(localData);
        if (guestItems.length === 0) return;

        const batch = writeBatch(db);

        for (const item of guestItems) {
            const itemRef = doc(db, 'users', uid, 'cart', item.id);
            const itemDoc = await getDoc(itemRef);

            if (itemDoc.exists()) {
                // Merge quantity if exists
                batch.update(itemRef, {
                    quantity: itemDoc.data().quantity + item.quantity
                });
            } else {
                // Create new if missing
                const { id, ...itemData } = item;
                batch.set(itemRef, itemData);
            }
        }

        await batch.commit();
        localStorage.removeItem('mmherbal_cart'); // Clear after successful merge
    };

    // 4. Cart Operations (CRUD)
    const addToCart = async (product) => {
        if (user) {
            const itemRef = doc(db, 'users', user.uid, 'cart', product.id);
            const itemDoc = await getDoc(itemRef);

            if (itemDoc.exists()) {
                await setDoc(itemRef, { quantity: itemDoc.data().quantity + 1 }, { merge: true });
            } else {
                const { id, ...productData } = product;
                await setDoc(itemRef, { ...productData, quantity: 1 });
            }
        } else {
            const updatedCart = [...cart];
            const existing = updatedCart.find(i => i.id === product.id);
            if (existing) {
                existing.quantity += 1;
            } else {
                updatedCart.push({ ...product, quantity: 1 });
            }
            setCart(updatedCart);
            localStorage.setItem('mmherbal_cart', JSON.stringify(updatedCart));
        }
    };

    const removeFromCart = async (productId) => {
        if (user) {
            const itemRef = doc(db, 'users', user.uid, 'cart', productId);
            const { deleteDoc } = await import('firebase/firestore'); // Dynamic import if needed or use imported
            const { deleteDoc: delDoc } = await import('firebase/firestore');
            // Simplified: just use a new call
            import('firebase/firestore').then(({ deleteDoc }) => deleteDoc(itemRef));
        } else {
            const updatedCart = cart.filter(item => item.id !== productId);
            setCart(updatedCart);
            localStorage.setItem('mmherbal_cart', JSON.stringify(updatedCart));
        }
    };

    // Special fix for removeFromCart import and logic
    const deleteItemFromFirestore = async (productId) => {
        if (!user) return;
        const { deleteDoc } = await import('firebase/firestore');
        await deleteDoc(doc(db, 'users', user.uid, 'cart', productId));
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity < 1) return;
        if (user) {
            const itemRef = doc(db, 'users', user.uid, 'cart', productId);
            await setDoc(itemRef, { quantity }, { merge: true });
        } else {
            const updatedCart = cart.map(item =>
                item.id === productId ? { ...item, quantity } : item
            );
            setCart(updatedCart);
            localStorage.setItem('mmherbal_cart', JSON.stringify(updatedCart));
        }
    };

    const clearCart = async () => {
        if (user) {
            const cartRef = collection(db, 'users', user.uid, 'cart');
            const snapshot = await (await import('firebase/firestore')).getDocs(cartRef);
            const batch = writeBatch(db);
            snapshot.docs.forEach(doc => batch.delete(doc.ref));
            await batch.commit();
        } else {
            setCart([]);
            localStorage.removeItem('mmherbal_cart');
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
                removeFromCart: user ? deleteItemFromFirestore : removeFromCart,
                updateQuantity,
                clearCart,
                cartTotal,
                cartCount,
                user,
                mergeGuestCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
