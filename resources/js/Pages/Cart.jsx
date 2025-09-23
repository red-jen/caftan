import { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useCart } from '@/Contexts/CartContext';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

    const formatPrice = (price) => {
        return `$${parseFloat(price).toFixed(2)}`;
    };

    const getItemTotalPrice = (item) => {
        // Use the stored totalPrice from cart context which is already correctly calculated
        return item.totalPrice;
    };

    const handleQuantityChange = (cartId, newQuantity) => {
        if (newQuantity < 1) {
            removeFromCart(cartId);
        } else {
            updateQuantity(cartId, newQuantity);
        }
    };

    if (cart.length === 0) {
        return (
            <MainLayout>
                <Head title="Shopping Cart - Maison Ensemble" />
                
                <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center py-16">
                            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h12" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                            <p className="text-gray-600 mb-8">Discover our beautiful Moroccan collection and add some items to your cart.</p>
                            <Link
                                href="/collection"
                                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                Browse Collection
                            </Link>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <Head title="Shopping Cart - Maison Ensemble" />
            
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 py-12">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 font-serif">Shopping Cart</h1>
                        <p className="text-gray-600 mt-2">{cart.length} {cart.length === 1 ? 'item' : 'items'} in your cart</p>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-8">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item) => (
                                <div key={item.cartId} className="bg-white rounded-xl shadow-lg p-6 border border-amber-100">
                                    <div className="flex items-center space-x-4">
                                        {/* Product Image */}
                                        <div className="flex-shrink-0 w-20 h-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-lg overflow-hidden">
                                            {item.main_image ? (
                                                <img 
                                                    src={item.main_image} 
                                                    alt={item.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-white text-xs">
                                                    No Image
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Details */}
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-gray-900 text-lg">{item.name}</h3>
                                            
                                            {/* Purchase Type Badge */}
                                            <div className="flex items-center space-x-2 mt-1">
                                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                                    item.type === 'rent' 
                                                        ? 'bg-blue-100 text-blue-800' 
                                                        : 'bg-green-100 text-green-800'
                                                }`}>
                                                    {item.type === 'rent' ? 'Rental' : 'Purchase'}
                                                </span>
                                                
                                                {item.type === 'rent' && (
                                                    <span className="text-sm text-gray-600">
                                                        for {item.rentalDays} {item.rentalDays === 1 ? 'day' : 'days'}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Price Information */}
                                            <div className="mt-2">
                                                {item.type === 'rent' ? (
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-gray-600">
                                                            {formatPrice(item.rental_price)} × {item.rentalDays} days × {item.quantity}
                                                        </div>
                                                        <div className="font-semibold text-amber-600">
                                                            {formatPrice(getItemTotalPrice(item))}
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="space-y-1">
                                                        <div className="text-sm text-gray-600">
                                                            {formatPrice(item.price)} × {item.quantity}
                                                        </div>
                                                        <div className="font-semibold text-amber-600">
                                                            {formatPrice(getItemTotalPrice(item))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Quantity Controls */}
                                        <div className="flex items-center space-x-3">
                                            <div className="flex items-center border border-gray-300 rounded-lg">
                                                <button
                                                    onClick={() => handleQuantityChange(item.cartId, item.quantity - 1)}
                                                    className="p-2 hover:bg-gray-100 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                    </svg>
                                                </button>
                                                <span className="px-4 py-2 font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => handleQuantityChange(item.cartId, item.quantity + 1)}
                                                    className="p-2 hover:bg-gray-100 transition-colors duration-200"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                                    </svg>
                                                </button>
                                            </div>

                                            {/* Remove Button */}
                                            <button
                                                onClick={() => removeFromCart(item.cartId)}
                                                className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-lg p-6 border border-amber-100 sticky top-24">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>
                                
                                {/* Cart Items Summary */}
                                <div className="space-y-3 mb-6">
                                    {cart.map((item) => (
                                        <div key={item.cartId} className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                {item.name} ({item.type === 'rent' ? 'Rent' : 'Buy'}) × {item.quantity}
                                            </span>
                                            <span className="font-medium">
                                                {formatPrice(getItemTotalPrice(item))}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="border-t border-gray-200 pt-4 mb-6">
                                    <div className="flex justify-between items-center">
                                        <span className="text-lg font-bold text-gray-900">Total</span>
                                        <span className="text-2xl font-bold text-amber-600">
                                            {formatPrice(getCartTotal())}
                                        </span>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="space-y-3">
                                    <button className="w-full py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-medium rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                                        Proceed to Checkout
                                    </button>
                                    
                                    <Link
                                        href="/collection"
                                        className="block w-full py-3 text-center border-2 border-amber-600 text-amber-600 font-medium rounded-lg hover:bg-amber-50 transition-colors duration-200"
                                    >
                                        Browse Collection
                                    </Link>
                                    
                                    <button
                                        onClick={clearCart}
                                        className="w-full py-2 text-red-600 hover:text-red-700 font-medium transition-colors duration-200"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
