import { createContext, useContext, useEffect, useState } from 'react';
import { userAuth } from '../auth/AuthContext';

const StoreContext = createContext(undefined);

export const StoreProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const { session } = userAuth();

  const saveCart = (nextCart) => {
    if (!session?.uid) return;
    try {
      localStorage.setItem(`cart_user_${session.uid}`, JSON.stringify(nextCart));
    } catch (error) {
      console.error('Unable to save cart to storage:', error);
    }
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      const nextCart = existing
        ? prev.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          )
        : [...prev, { product, quantity: 1 }];

      saveCart(nextCart);
      return nextCart;
    });
  };

  const removeFromCart = (productId) => {
    setCart((prev) => {
      const nextCart = prev.filter((item) => item.product.id !== productId);
      saveCart(nextCart);
      return nextCart;
    });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) => {
      const nextCart = prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      );
      saveCart(nextCart);
      return nextCart;
    });
  };

  const clearCart = () => {
    setCart([]);
    saveCart([]);
  };

  useEffect(() => {
    if (!session?.uid) {
      setCart([]);
      return;
    }

    const storedCart = localStorage.getItem(`cart_user_${session.uid}`);
    if (storedCart) {
      try {
        const parsed = JSON.parse(storedCart);
        if (Array.isArray(parsed)) {
          setCart(parsed);
        } else {
          setCart([]);
        }
      } catch (error) {
        console.error('Unable to parse stored cart:', error);
        setCart([]);
      }
    } else {
      setCart([]);
    }
  }, [session?.uid]);

  useEffect(() => {
    if (!session?.uid) return;
    saveCart(cart);
  }, [cart, session?.uid]);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const placeOrder = () => {
    if (cart.length === 0) return '';
    
    const newOrder = {
      id: `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      items: [...cart],
      total: cartTotal,
      status: 'Processing',
      date: new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    };
    
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    
    // Simulate order progression
    setTimeout(() => {
      setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'Shipped' } : o));
    }, 15000);
    setTimeout(() => {
      setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'Out for Delivery' } : o));
    }, 30000);
    setTimeout(() => {
      setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'Delivered' } : o));
    }, 45000);

    return newOrder.id;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        orders,
        placeOrder,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (context === undefined) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
