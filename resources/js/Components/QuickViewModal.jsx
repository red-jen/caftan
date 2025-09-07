import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Link } from '@inertiajs/react';
import { useCart } from '@/Contexts/CartContext';

export default function QuickViewModal({ isOpen, onClose, product }) {
    const { addToCart, toggleWishlist, isInWishlist } = useCart();

    if (!product) return null;

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.main_image_url,
            quantity: 1
        });
    };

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
                                                onError={(e) => {
                                                    // Fallback to elegant silhouette if image fails to load
                                                    e.target.style.display = 'none';
                                                    e.target.nextElementSibling.style.display = 'block';
                                                }}
                                            />
                                        ) : null}
                                        
                                        {/* Fallback elegant silhouette */}
                                        <div className={`absolute inset-0 ${product.main_image_url ? 'hidden' : 'block'}`}>
                                            {/* Elegant fabric texture background */}
                                            <div className="absolute inset-0 opacity-10">
                                                <svg viewBox="0 0 400 400" className="w-full h-full">
                                                    <defs>
                                                        <pattern id={`quick-pattern-${product.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                                            <path d="M0,20 Q10,10 20,20 T40,20" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.3"/>
                                                            <path d="M0,30 Q10,25 20,30 T40,30" stroke="#f59e0b" strokeWidth="0.5" fill="none" opacity="0.2"/>
                                                        </pattern>
                                                    </defs>
                                                    <rect width="400" height="400" fill={`url(#quick-pattern-${product.id})`}/>
                                                </svg>
                                            </div>
                                            
                                            {/* Elegant caftan silhouette */}
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="relative">
                                                    {/* Main caftan shape */}
                                                    <div className="w-40 h-80 relative">
                                                        {/* Caftan body */}
                                                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-64 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-800 rounded-t-3xl rounded-b-full opacity-80 shadow-2xl">
                                                            {/* Golden embroidery lines */}
                                                            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60"></div>
                                                            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60"></div>
                                                            <div className="absolute top-18 left-1/2 transform -translate-x-1/2 w-18 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60"></div>
                                                        </div>
                                                        
                                                        {/* Sleeves */}
                                                        <div className="absolute top-8 left-0 w-10 h-20 bg-gradient-to-b from-amber-600 to-amber-700 rounded-l-full opacity-70 transform -rotate-12"></div>
                                                        <div className="absolute top-8 right-0 w-10 h-20 bg-gradient-to-b from-amber-600 to-amber-700 rounded-r-full opacity-70 transform rotate-12"></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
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
                                        <div className="text-3xl font-bold text-amber-600">
                                            ${product.price}
                                        </div>

                                        {/* Category */}
                                        <div>
                                            <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-sm font-medium">
                                                {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                                            </span>
                                        </div>

                                        {/* Colors */}
                                        {product.colors && product.colors.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 mb-2">Available Colors:</h4>
                                                <div className="flex space-x-2">
                                                    {product.colors.map((color, index) => (
                                                        <div
                                                            key={index}
                                                            className="w-6 h-6 rounded-full border-2 border-gray-300 shadow-sm"
                                                            style={{
                                                                backgroundColor: 
                                                                    color === 'black' ? '#000000' :
                                                                    color === 'gold' ? '#f59e0b' :
                                                                    color === 'navy' ? '#1e3a8a' :
                                                                    color === 'emerald' ? '#10b981' :
                                                                    color === 'silver' ? '#9ca3af' : '#d1d5db'
                                                            }}
                                                            title={color.replace('-', ' ').toUpperCase()}
                                                        ></div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Materials */}
                                        {product.materials && product.materials.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium text-gray-900 mb-2">Materials:</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {product.materials.map((material, index) => (
                                                        <span
                                                            key={index}
                                                            className="inline-block px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-md"
                                                        >
                                                            {material}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Stock Status */}
                                        <div>
                                            {product.in_stock ? (
                                                <span className="text-green-600 font-medium">✓ In Stock</span>
                                            ) : (
                                                <span className="text-red-600 font-medium">✗ Out of Stock</span>
                                            )}
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex space-x-4">
                                            <button
                                                onClick={handleAddToCart}
                                                disabled={!product.in_stock}
                                                className="flex-1 py-3 px-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                            >
                                                Add to Cart
                                            </button>
                                            
                                            <button
                                                onClick={() => toggleWishlist(product)}
                                                className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                                                    isInWishlist(product.id)
                                                        ? 'border-red-500 text-red-500 bg-red-50'
                                                        : 'border-gray-300 text-gray-600 hover:border-red-500 hover:text-red-500'
                                                }`}
                                            >
                                                <svg className="w-5 h-5" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* View Full Details Link */}
                                        <Link
                                            href={route('products.show', product.id)}
                                            className="block text-center py-2 text-amber-600 hover:text-amber-700 font-medium transition-colors duration-200"
                                        >
                                            View Full Details →
                                        </Link>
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
