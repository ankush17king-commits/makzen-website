import React from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cartItems, removeFromCart, updateQuantity, cartTotal } = useCart();

  const handleCheckout = () => {
    // In a real app, this would redirect to checkout
    alert("Proceeding to checkout!");
    setIsCartOpen(false);
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-makzen-charcoal/60 z-50 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-makzen-cream z-50 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-makzen-beige">
              <h2 className="text-xl font-heading font-bold flex items-center gap-2">
                <ShoppingBag size={20} />
                Your Cart
              </h2>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:bg-makzen-beige rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-makzen-beige rounded-full flex items-center justify-center text-makzen-orange">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-lg font-medium text-makzen-charcoal/70">Your cart is empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 px-6 py-2 bg-makzen-orange text-white font-medium rounded hover:bg-makzen-saffron transition-colors"
                  >
                    Start Snacking
                  </button>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    {/* Item Image */}
                    <div className={`w-20 h-24 rounded ${item.imageColor} flex-shrink-0 flex items-center justify-center p-2`}>
                      {/* Placeholder for product image */}
                      <div className="text-white text-[10px] font-bold text-center opacity-70">
                        Makzen<br/>Pouch
                      </div>
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-sm">{item.name}</h3>
                          <p className="text-xs text-makzen-charcoal/60 mt-1">60g Pouch</p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-makzen-charcoal/40 hover:text-red-500 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        {/* Quantity Selector */}
                        <div className="flex items-center border border-makzen-beige rounded">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 px-2 hover:bg-makzen-beige transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-medium px-2">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 px-2 hover:bg-makzen-beige transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <p className="font-semibold text-sm">₹{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 bg-white border-t border-makzen-beige">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-medium">Subtotal</span>
                  <span className="font-bold text-lg">₹{cartTotal}</span>
                </div>
                
                {cartTotal >= 599 ? (
                  <p className="text-xs text-makzen-green font-medium mb-4 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-makzen-green"></span>
                    You've unlocked FREE shipping!
                  </p>
                ) : (
                  <p className="text-xs text-makzen-charcoal/60 mb-4">
                    Add ₹{599 - cartTotal} more to unlock free shipping.
                  </p>
                )}

                <button 
                  onClick={handleCheckout}
                  className="w-full bg-makzen-green text-makzen-cream py-4 rounded font-bold tracking-wide hover:bg-opacity-90 transition-all flex justify-center items-center gap-2"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
