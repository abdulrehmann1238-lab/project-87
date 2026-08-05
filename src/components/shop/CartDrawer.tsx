import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, Tag, CheckCircle2 } from 'lucide-react';
import type { CartItem } from '../../types/studio';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, qty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (view: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate
}) => {
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discount) / 100;
  const shipping = subtotal > 150 ? 0 : 15;
  const total = subtotal - discountAmount + shipping;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'KINETIC10') {
      setDiscount(10);
      setCouponApplied(true);
    } else {
      alert('Invalid Promo Code. Try "KINETIC10" for 10% off demo promo.');
    }
  };

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      onClearCart();
      alert('Order Confirmed! Dispatch notification sent to studio warehouse.');
      onClose();
      onNavigate('shop');
    }, 1600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-[#121316]/60 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="bg-[#FAF8F5] max-w-md w-full h-full shadow-2xl border-l border-[#EBE6DD] flex flex-col justify-between p-6 overflow-y-auto"
        >
          {/* Header */}
          <div>
            <div className="flex justify-between items-center pb-6 border-b border-[#EBE6DD]">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#5F6450]" />
                <h3 className="font-serif text-2xl uppercase tracking-wider text-[#121316]">
                  STUDIO BAG ({cartItems.reduce((a, b) => a + b.quantity, 0)})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-[#8C857B] hover:text-[#121316] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Cart Item List */}
            {cartItems.length === 0 ? (
              <div className="py-20 text-center space-y-4">
                <ShoppingBag className="w-12 h-12 text-[#8C857B]/40 mx-auto" />
                <p className="font-serif text-xl text-[#121316]">YOUR BAG IS CURRENTLY EMPTY</p>
                <p className="text-xs text-[#8C857B]">Explore our curated Grip Tech, Silk Fabrics, and Soma Activewear.</p>
                <button
                  onClick={() => {
                    onClose();
                    onNavigate('shop');
                  }}
                  className="bg-[#121316] text-white text-xs uppercase tracking-widest px-6 py-3 rounded-full font-semibold"
                >
                  SHOP MERCHANDISE →
                </button>
              </div>
            ) : (
              <div className="py-6 space-y-4 divide-y divide-[#EBE6DD]">
                {cartItems.map((item) => (
                  <div key={item.product.id} className="pt-4 flex gap-4 items-center">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-xl object-cover border border-[#EBE6DD]"
                    />
                    <div className="flex-1">
                      <h4 className="font-serif text-base text-[#121316] font-semibold">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-[#8C857B]">${item.product.price} AUD</p>

                      {/* Quantity Modifier */}
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                          className="w-6 h-6 rounded-md bg-[#EBE6DD] text-[#121316] text-xs font-bold"
                        >
                          -
                        </button>
                        <span className="text-xs font-mono">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-md bg-[#EBE6DD] text-[#121316] text-xs font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-mono text-sm font-bold text-[#121316] block">
                        ${item.product.price * item.quantity} AUD
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-red-500 hover:text-red-700 text-xs mt-2 inline-block"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cartItems.length > 0 && (
            <div className="border-t border-[#EBE6DD] pt-6 space-y-4">
              
              {/* Promo Code Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-3 w-4 h-4 text-[#8C857B]" />
                  <input
                    type="text"
                    placeholder="Promo Code (KINETIC10)"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    className="w-full bg-white border border-[#EBE6DD] rounded-xl pl-9 pr-3 py-2 text-xs text-[#121316]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#EBE6DD] hover:bg-[#5F6450] hover:text-white text-xs font-semibold px-4 rounded-xl transition-colors"
                >
                  APPLY
                </button>
              </form>

              {couponApplied && (
                <p className="text-xs text-[#5F6450] font-mono flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 10% DISCOUNT APPLIED
                </p>
              )}

              {/* Subtotals */}
              <div className="space-y-1.5 text-xs text-[#8C857B] font-sans">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono">${subtotal.toFixed(2)} AUD</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#5F6450]">
                    <span>Discount ({discount}%)</span>
                    <span className="font-mono">-${discountAmount.toFixed(2)} AUD</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Australia Express Shipping</span>
                  <span className="font-mono">{shipping === 0 ? 'FREE' : `$${shipping} AUD`}</span>
                </div>
                <div className="flex justify-between text-base font-serif font-bold text-[#121316] pt-2 border-t border-[#EBE6DD]">
                  <span>Total</span>
                  <span className="font-mono text-[#5F6450]">${total.toFixed(2)} AUD</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleSimulateCheckout}
                disabled={isCheckingOut}
                className="w-full bg-[#121316] hover:bg-[#5F6450] text-white text-xs uppercase tracking-widest py-4 rounded-full font-bold transition-all shadow-lg flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  <span>DISPATCHING ORDER...</span>
                ) : (
                  <span>CHECKOUT NOW → (${total.toFixed(2)} AUD)</span>
                )}
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
