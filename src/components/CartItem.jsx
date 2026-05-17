import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../CartSlice.jsx';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

const CartItem = ({ onContinueShopping }) => {
    const cartItems = useSelector((state) => state.cart.items);
    const dispatch = useDispatch();

    const calculateTotalAmount = () => {
        return cartItems.reduce((total, item) => {
            const cost = parseFloat(item.cost.replace('$', ''));
            return total + cost * item.quantity;
        }, 0).toFixed(2);
    };

    const handleIncrement = (item) => {
        dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
    };

    const handleDecrement = (item) => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = (name) => {
        dispatch(removeItem(name));
    };

    const handleCheckout = () => {
        alert('Checkout feature coming soon!');
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemAnim = {
        hidden: { opacity: 0, x: -20 },
        show: { opacity: 1, x: 0 }
    };

    return (
        <div className="cart-container max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-serif font-bold text-green-900">Your Shopping Cart</h2>
                <div className="text-xl font-bold text-green-700 bg-green-50 px-6 py-2 rounded-full border border-green-100">
                    Total: ${calculateTotalAmount()}
                </div>
            </div>

            {cartItems.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
                    <ShoppingBag className="w-20 h-20 text-gray-200 mx-auto mb-4" />
                    <p className="text-xl text-gray-500 mb-8">Your cart is feeling a bit empty...</p>
                    <button 
                        onClick={onContinueShopping}
                        className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center gap-2 mx-auto"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Start Shopping
                    </button>
                </div>
            ) : (
                <>
                    <motion.div 
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-4 mb-12"
                    >
                        {cartItems.map((item, index) => {
                            const unitCost = parseFloat(item.cost.replace('$', ''));
                            const itemTotal = (unitCost * item.quantity).toFixed(2);

                            return (
                                <motion.div 
                                    key={index}
                                    variants={itemAnim}
                                    className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-6"
                                >
                                    <img 
                                        src={item.image} 
                                        alt={item.name} 
                                        className="w-24 h-24 object-cover rounded-xl shadow-inner"
                                        referrerPolicy="no-referrer"
                                    />
                                    <div className="flex-grow">
                                        <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                                        <p className="text-gray-500 text-sm">{item.cost} / unit</p>
                                        <div className="mt-2 text-green-700 font-semibold">Subtotal: ${itemTotal}</div>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 bg-gray-50 p-2 rounded-xl">
                                        <button 
                                            onClick={() => handleDecrement(item)}
                                            className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-green-600 transition-colors"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="font-bold w-4 text-center">{item.quantity}</span>
                                        <button 
                                            onClick={() => handleIncrement(item)}
                                            className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:text-green-600 transition-colors"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <button 
                                        onClick={() => handleRemove(item.name)}
                                        className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-xl transition-all"
                                    >
                                        <Trash2 className="w-6 h-6" />
                                    </button>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button 
                            onClick={onContinueShopping}
                            className="w-full sm:w-auto px-10 py-4 bg-white border-2 border-green-600 text-green-600 rounded-2xl font-bold hover:bg-green-50 transition-all flex items-center justify-center gap-2"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Continue Shopping
                        </button>
                        <button 
                            onClick={handleCheckout}
                            className="w-full sm:w-auto px-10 py-4 bg-green-600 text-white rounded-2xl font-bold hover:bg-green-700 shadow-lg shadow-green-200 transition-all"
                        >
                            Checkout Now
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CartItem;
