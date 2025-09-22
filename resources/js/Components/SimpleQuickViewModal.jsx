import { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Link } from '@inertiajs/react';
import { useCart } from '@/Contexts/CartContext';

export default function SimpleQuickViewModal({ isOpen, onClose, product }) {
    const { addToCart, toggleWishlist, isInWishlist } = useCart();
    const [selectedType, setSelectedType] = useState('buy');
    const [rentalDays, setRentalDays] = useState(1);
    const [quantity, setQuantity] = useState(1);

    if (!product) return null;

    const handleAddToCart = () => {
        const options = {
            quantity: quantity,
            type: selectedType,
        };

        if (selectedType === 'rent') {
            options.rentalDays = rentalDays;
        }

        addToCart(product, options);
        onClose(); // Close modal after adding to cart
    };

    const getTotalPrice = () => {
        if (selectedType === 'rent' && product.rental_price) {
            return product.rental_price * rentalDays * quantity;
        }
        return (product.sale_price || product.price) * quantity;
    };

    const canRent = product.is_rental && product.rental_price;

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black bg-opacity-50" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                                <div className="flex justify-between items-start mb-4">
                                    <Dialog.Title as="h3" className="text-2xl font-bold text-gray-900 font-serif">
                                        Quick View
                                    </Dialog.Title>
                                    <button
                                        onClick={onClose}
                                        className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    {/* Product Image */}
                                    <div className="relative h-96 bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden rounded-xl">
                                        {/* Display actual product image if available */}
                                        {product.main_image_url ? (
                                            <img 
                                                src={product.main_image_url} 
                                                alt={product.name}
                                                className="absolute inset-0 w-full h-full object-cover"
                                            />
                                        ) : 
                                        <div className="flex h-full items-center justify-center text-white text-lg">
                                            No image available
                                        </div>
                                        }
                                    </div>

                                    {/* Product Details */}
                                    <div className="space-y-6">
                                        <div>
                                            <h2 className="text-3xl font-bold text-gray-900 font-serif mb-2">
                                                {product.name}
                                            </h2>
                                            <p className="text-gray-600 leading-relaxed">
                                                {product.description}
                                            </p>
                                        </div>

                                        {/* Price */}
                                        <div className="space-y-2">
                                            <div className="text-3xl font-bold text-amber-600">
                                                ${getTotalPrice().toFixed(2)}
                                            </div>
                                            {selectedType === 'buy' && (
                                                <div className="text-sm text-gray-500">
                                                    ${(product.sale_price || product.price).toFixed(2)} each
                                                </div>
                                            )}
                                            {selectedType === 'rent' && product.rental_price && (
                                                <div className="text-sm text-gray-500">
                                                    ${product.rental_price.toFixed(2)} per day
                                                </div>
                                            )}
                                        </div>

                                        {/* Purchase Type Selection */}
                                        <div className="space-y-4">
                                            <h4 className="font-semibold text-gray-900">Choose an option:</h4>
                                            <div className="flex space-x-4">
                                                {/* Buy Option */}
                                                <label className={`flex-1 p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                                                    selectedType === 'buy' 
                                                        ? 'border-amber-500 bg-amber-50' 
                                                        : 'border-gray-300 hover:border-gray-400'
                                                }`}>
                                                    <input
                                                        type="radio"
                                                        name="purchaseType"
                                                        value="buy"
                                                        checked={selectedType === 'buy'}
                                                        onChange={(e) => setSelectedType(e.target.value)}
                                                        className="sr-only"
                                                    />
                                                    <div className="text-center">
                                                        <div className="font-semibold text-gray-900">Buy</div>
                                                        <div className="text-sm text-gray-600 mt-1">
                                                            ${(product.sale_price || product.price).toFixed(2)}
                                                        </div>
                                                        <div className="text-xs text-gray-500 mt-1">Own it forever</div>
                                                    </div>
                                                </label>

                                                {/* Rent Option */}
                                                {canRent && (
                                                    <label className={`flex-1 p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                                                        selectedType === 'rent' 
                                                            ? 'border-amber-500 bg-amber-50' 
                                                            : 'border-gray-300 hover:border-gray-400'
                                                    }`}>
                                                        <input
                                                            type="radio"
                                                            name="purchaseType"
                                                            value="rent"
                                                            checked={selectedType === 'rent'}
                                                            onChange={(e) => setSelectedType(e.target.value)}
                                                            className="sr-only"
                                                        />
                                                        <div className="text-center">
                                                            <div className="font-semibold text-gray-900">Rent</div>
                                                            <div className="text-sm text-gray-600 mt-1">
                                                                ${product.rental_price.toFixed(2)}/day
                                                            </div>
                                                            <div className="text-xs text-gray-500 mt-1">Perfect for events</div>
                                                        </div>
                                                    </label>
                                                )}
                                            </div>
                                        </div>

                                        {/* Rental Days Selection */}
                                        {selectedType === 'rent' && canRent && (
                                            <div className="space-y-2">
                                                <label htmlFor="rentalDays" className="block text-sm font-medium text-gray-700">
                                                    Rental Duration (days)
                                                </label>
                                                <select
                                                    id="rentalDays"
                                                    value={rentalDays}
                                                    onChange={(e) => setRentalDays(parseInt(e.target.value))}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                >
                                                    {[1, 2, 3, 4, 5, 6, 7, 14, 21, 30].map(days => (
                                                        <option key={days} value={days}>
                                                            {days} {days === 1 ? 'day' : 'days'}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        )}

                                        {/* Quantity Selection */}
                                        <div className="space-y-2">
                                            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">
                                                Quantity
                                            </label>
                                            <select
                                                id="quantity"
                                                value={quantity}
                                                onChange={(e) => setQuantity(parseInt(e.target.value))}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            >
                                                {[1, 2, 3, 4, 5].map(qty => (
                                                    <option key={qty} value={qty}>
                                                        {qty}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        {/* Security Deposit Info for Rentals */}
                                        {selectedType === 'rent' && canRent && product.security_deposit && (
                                            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                <div className="flex items-center">
                                                    <svg className="w-4 h-4 text-blue-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <span className="text-sm text-blue-700">
                                                        Security deposit: ${product.security_deposit.toFixed(2)} (refundable)
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {/* Category */}
                                        <div>
                                            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                                                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                                            </span>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="space-y-4">
                                            {/* Main Action Button */}
                                            <button
                                                onClick={handleAddToCart}
                                                disabled={!product.stock_quantity || product.stock_quantity <= 0}
                                                className="w-full py-4 px-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-1"
                                            >
                                                <span className="flex items-center justify-center space-x-2">
                                                    <span>
                                                        {selectedType === 'rent' ? `🎭 Rent for ${rentalDays} ${rentalDays === 1 ? 'day' : 'days'}` : '🛍️ Add to Cart'}
                                                    </span>
                                                    <span className="ml-2 font-bold">
                                                        ${getTotalPrice().toFixed(2)}
                                                    </span>
                                                </span>
                                            </button>
                                            
                                            {/* Secondary Actions */}
                                            <div className="grid grid-cols-2 gap-3">
                                                {/* View Full Details Button */}
                                                <Link
                                                    href={route('products.show', product.id)}
                                                    onClick={onClose}
                                                    className="flex-1 py-3 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-medium text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 transform hover:-translate-y-0.5"
                                                >
                                                    <span className="flex items-center justify-center space-x-2">
                                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                        <span>View Details</span>
                                                    </span>
                                                </Link>
                                                
                                                {/* Wishlist Button */}
                                                <button
                                                    onClick={() => toggleWishlist(product)}
                                                    className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all duration-300 hover:scale-105 transform hover:-translate-y-0.5 shadow-md hover:shadow-lg ${
                                                        isInWishlist(product.id) 
                                                            ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white' 
                                                            : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-red-400 hover:text-red-500'
                                                    }`}
                                                >
                                                    <span className="flex items-center justify-center space-x-2">
                                                        <svg className="w-4 h-4" fill={isInWishlist(product.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                        </svg>
                                                        <span className="text-sm">
                                                            {isInWishlist(product.id) ? 'Saved' : 'Save'}
                                                        </span>
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
}
