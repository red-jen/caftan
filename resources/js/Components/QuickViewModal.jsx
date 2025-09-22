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
                    <div className="fixed inset-0 bg-amber-900/70 backdrop-blur-sm" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95 rotate-2"
                            enterTo="opacity-100 scale-100 rotate-0"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100 rotate-0"
                            leaveTo="opacity-0 scale-95 rotate-2"
                        >
                            <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-3xl bg-gradient-to-b from-amber-50 via-white to-amber-50 p-1 text-left align-middle transition-all">
                                {/* Decorative border */}
                                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 rounded-3xl opacity-20"></div>
                                
                                <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-6 sm:p-8 shadow-inner">
                                    {/* Corner decorations */}
                                    <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-amber-500/30 rounded-tl-xl"></div>
                                    <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-amber-500/30 rounded-tr-xl"></div>
                                    <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-amber-500/30 rounded-bl-xl"></div>
                                    <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-amber-500/30 rounded-br-xl"></div>
                                    
                                    {/* Background pattern */}
                                    <div className="absolute inset-0 opacity-5 pointer-events-none">
                                        <svg viewBox="0 0 400 400" className="w-full h-full">
                                            <defs>
                                                <pattern id={`moroccan-modal-${product.id}`} x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                                                    <path d="M25,0 L50,25 L25,50 L0,25 Z" fill="none" stroke="#d97706" strokeWidth="0.5" opacity="0.8"/>
                                                    <circle cx="25" cy="25" r="2" fill="#f59e0b"/>
                                                </pattern>
                                            </defs>
                                            <rect width="100%" height="100%" fill={`url(#moroccan-modal-${product.id})`}/>
                                        </svg>
                                    </div>
                                    
                                    <div className="relative">
                                        {/* Header with Moroccan elements */}
                                        <div className="flex justify-between items-center mb-6">
                                            <Dialog.Title className="flex items-center">
                                                {/* Decorative element */}
                                                <div className="w-1.5 h-8 bg-gradient-to-b from-amber-400 to-orange-500 rounded-full mr-4"></div>
                                                <div>
                                                    <span className="block text-xs text-amber-600 uppercase tracking-widest mb-1">تشكيلة حصرية</span>
                                                    <h3 className="text-2xl font-bold text-gray-900 font-serif">
                                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 via-orange-500 to-red-500">
                                                            Aperçu Rapide
                                                        </span>
                                                    </h3>
                                                </div>
                                            </Dialog.Title>
                                            
                                            <button
                                                onClick={onClose}
                                                className="p-2 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors duration-200 group focus:outline-none focus:ring-2 focus:ring-amber-500/30"
                                                aria-label="Close"
                                            >
                                                <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>

                                        {/* Decorative divider */}
                                        <div className="relative flex items-center justify-center my-4">
                                            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
                                            <svg className="mx-4" width="24" height="8" viewBox="0 0 24 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M0,4 C6,0 18,0 24,4 C18,8 6,8 0,4 Z" fill="#FCD34D" fillOpacity="0.4" />
                                            </svg>
                                            <div className="w-24 h-px bg-gradient-to-r from-amber-300 via-transparent to-transparent"></div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-8">
                                            {/* Product Image - Moroccan styled frame */}
                                            <div className="relative overflow-hidden rounded-2xl shadow-lg">
                                                {/* Inner border glow */}
                                                <div className="absolute -inset-1 bg-gradient-to-br from-amber-400/30 via-orange-500/30 to-red-500/30 rounded-2xl blur"></div>
                                                
                                                {/* Image container with decorative elements */}
                                                <div className="relative h-96 bg-gradient-to-br from-amber-900 via-orange-900 to-red-900 rounded-xl overflow-hidden">
                                                    {/* Ornamental corners */}
                                                    <div className="absolute top-2 left-2 w-10 h-10 border-t-2 border-l-2 border-amber-400/50 rounded-tl-lg z-10"></div>
                                                    <div className="absolute top-2 right-2 w-10 h-10 border-t-2 border-r-2 border-amber-400/50 rounded-tr-lg z-10"></div>
                                                    <div className="absolute bottom-2 left-2 w-10 h-10 border-b-2 border-l-2 border-amber-400/50 rounded-bl-lg z-10"></div>
                                                    <div className="absolute bottom-2 right-2 w-10 h-10 border-b-2 border-r-2 border-amber-400/50 rounded-br-lg z-10"></div>
                                                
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
                                                        <div className="absolute inset-0 bg-gradient-to-b from-amber-800/40 via-amber-800/30 to-amber-700/40">
                                                            <svg viewBox="0 0 400 400" className="w-full h-full opacity-20">
                                                                <defs>
                                                                    <pattern id={`quick-pattern-${product.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                                                        <path d="M0,20 Q10,10 20,20 T40,20" stroke="#f8b76b" strokeWidth="1" fill="none" opacity="0.4"/>
                                                                        <path d="M0,30 Q10,25 20,30 T40,30" stroke="#f8b76b" strokeWidth="0.5" fill="none" opacity="0.3"/>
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
                                                                    <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-32 h-64 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-700 rounded-t-3xl rounded-b-full opacity-90 shadow-xl">
                                                                        {/* Golden embroidery lines */}
                                                                        <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-20 h-px bg-gradient-to-r from-transparent via-yellow-200 to-transparent opacity-70"></div>
                                                                        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-yellow-200 to-transparent opacity-70"></div>
                                                                        <div className="absolute top-18 left-1/2 transform -translate-x-1/2 w-18 h-px bg-gradient-to-r from-transparent via-yellow-200 to-transparent opacity-70"></div>
                                                                        
                                                                        {/* Traditional Moroccan pattern */}
                                                                        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 w-16 h-16 opacity-50">
                                                                            <svg viewBox="0 0 60 60" className="w-full h-full">
                                                                                <path d="M30,10 L40,30 L30,50 L20,30 Z" fill="none" stroke="#f8b76b" strokeWidth="1"/>
                                                                                <circle cx="30" cy="30" r="3" fill="#f8b76b" opacity="0.7"/>
                                                                                <circle cx="30" cy="20" r="1.5" fill="#f8b76b" opacity="0.5"/>
                                                                                <circle cx="30" cy="40" r="1.5" fill="#f8b76b" opacity="0.5"/>
                                                                                <circle cx="20" cy="30" r="1.5" fill="#f8b76b" opacity="0.5"/>
                                                                                <circle cx="40" cy="30" r="1.5" fill="#f8b76b" opacity="0.5"/>
                                                                            </svg>
                                                                        </div>
                                                                    </div>
                                                                    
                                                                    {/* Sleeves */}
                                                                    <div className="absolute top-8 left-0 w-10 h-20 bg-gradient-to-b from-amber-400 to-amber-600 rounded-l-full opacity-80 transform -rotate-12"></div>
                                                                    <div className="absolute top-8 right-0 w-10 h-20 bg-gradient-to-b from-amber-400 to-amber-600 rounded-r-full opacity-80 transform rotate-12"></div>
                                                                    
                                                                    {/* Neckline */}
                                                                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-8 h-6 bg-gradient-to-b from-amber-300 to-amber-500 rounded-b-lg opacity-80"></div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Featured badge if applicable */}
                                                    {product.featured && (
                                                        <div className="absolute top-6 left-6 transform -rotate-6">
                                                            <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white px-4 py-1 rounded-lg text-sm font-bold shadow-lg">
                                                                ✨ Collection Prestige
                                                            </div>
                                                        </div>
                                                    )}
                                                    
                                                    {/* Subtle gradient overlay */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-amber-900/40 to-transparent"></div>
                                                </div>
                                            </div>

                                            {/* Product Details */}
                                            <div className="space-y-6">
                                                <div>
                                                    {/* Product title with decorative elements */}
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <div className="h-px w-8 bg-gradient-to-r from-amber-400 to-transparent"></div>
                                                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 font-serif">
                                                            {product.name}
                                                        </h2>
                                                    </div>
                                                    
                                                    {/* Description with elegant styling */}
                                                    <p className="text-gray-600 leading-relaxed border-l-2 border-amber-200/50 pl-4 my-4 italic">
                                                        {product.description}
                                                    </p>
                                                </div>

                                                {/* Price with Moroccan styling */}
                                                <div className="bg-amber-50/80 backdrop-blur-sm p-4 rounded-xl border border-amber-200/30 shadow-inner">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-sm text-amber-700 font-medium">Prix:</span>
                                                        <span className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-500 to-red-600">
                                                            ${product.price}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Enhanced Category Badge */}
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-sm text-amber-700">Catégorie:</span>
                                                    <span className="inline-block px-4 py-1.5 bg-gradient-to-r from-amber-100 to-amber-200/70 text-amber-800 rounded-lg text-sm font-medium border border-amber-200/30 shadow-sm">
                                                        {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                                                    </span>
                                                </div>

                                                {/* Colors with Moroccan-styled selector */}
                                                {product.colors && product.colors.length > 0 && (
                                                    <div className="space-y-2">
                                                        <h4 className="text-sm font-medium text-amber-700 flex items-center">
                                                            <span className="w-1 h-4 bg-amber-400 rounded-full mr-2"></span>
                                                            Couleurs Disponibles:
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {product.colors.map((color, index) => {
                                                                const colorCode = 
                                                                    color === 'black' ? '#000000' :
                                                                    color === 'gold' ? '#f59e0b' :
                                                                    color === 'navy' ? '#1e3a8a' :
                                                                    color === 'emerald' ? '#10b981' :
                                                                    color === 'silver' ? '#9ca3af' :
                                                                    color === 'forest-green' ? '#166534' :
                                                                    color === 'burgundy' ? '#991b1b' :
                                                                    color === 'royal-blue' ? '#1e40af' :
                                                                    color === 'midnight' ? '#0f172a' :
                                                                    color === 'terracotta' ? '#dc2626' :
                                                                    color === 'rust' ? '#b91c1c' :
                                                                    color === 'amber' ? '#f59e0b' :
                                                                    color === 'beige' ? '#d6d3d1' :
                                                                    color === 'brown' ? '#92400e' :
                                                                    color === 'deep-blue' ? '#1e3a8a' :
                                                                    color === 'indigo' ? '#4338ca' :
                                                                    color === 'white' ? '#ffffff' :
                                                                    color === 'cream' ? '#fef7cd' :
                                                                    color === 'pearl' ? '#f3f4f6' :
                                                                    color === 'charcoal' ? '#374151' :
                                                                    color === 'rose-gold' ? '#f97316' :
                                                                    color === 'blush' ? '#fecaca' :
                                                                    color === 'copper' ? '#ea580c' :
                                                                    color === 'bronze' ? '#92400e' :
                                                                    color === 'gray' ? '#6b7280' : '#d1d5db';
                                                                
                                                                return (
                                                                    <button
                                                                        key={index}
                                                                        type="button"
                                                                        className={`w-8 h-8 rounded-full transition-all duration-300 ${
                                                                            selectedColor === color 
                                                                                ? 'ring-2 ring-amber-500 ring-offset-2 scale-110' 
                                                                                : 'hover:scale-110'
                                                                        }`}
                                                                        style={{
                                                                            backgroundColor: colorCode,
                                                                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                                                        }}
                                                                        onClick={() => setSelectedColor(color)}
                                                                        title={color.replace('-', ' ').charAt(0).toUpperCase() + color.replace('-', ' ').slice(1)}
                                                                    ></button>
                                                                );
                                                            })}
                                                        </div>
                                                        {selectedColor && (
                                                            <p className="text-xs text-amber-600 mt-1">
                                                                {selectedColor.replace('-', ' ').charAt(0).toUpperCase() + selectedColor.replace('-', ' ').slice(1)}
                                                            </p>
                                                        )}
                                                    </div>
                                                )}

                                                {/* Materials with Moroccan-inspired tags */}
                                                {product.materials && product.materials.length > 0 && (
                                                    <div className="space-y-2">
                                                        <h4 className="text-sm font-medium text-amber-700 flex items-center">
                                                            <span className="w-1 h-4 bg-amber-400 rounded-full mr-2"></span>
                                                            Matériaux:
                                                        </h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {product.materials.map((material, index) => (
                                                                <span
                                                                    key={index}
                                                                    className="inline-block px-3 py-1.5 bg-amber-50 text-amber-700 text-sm rounded-lg shadow-sm border border-amber-200/40"
                                                                    style={{ transform: index % 2 === 0 ? 'rotate(-0.5deg)' : 'rotate(0.5deg)' }}
                                                                >
                                                                    {material}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Stock Status with Moroccan styling */}
                                                <div>
                                                    {product.in_stock ? (
                                                        <div className="flex items-center space-x-2 text-emerald-600">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            <span className="font-medium">Disponible en stock</span>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center space-x-2 text-red-500">
                                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                            </svg>
                                                            <span className="font-medium">Actuellement indisponible</span>
                                                        </div>
                                                    )}
                                                </div>
                                                
                                                {/* Quantity selector */}
                                                {product.in_stock && (
                                                    <div className="flex items-center space-x-4">
                                                        <span className="text-sm font-medium text-amber-700">Quantité:</span>
                                                        <div className="flex items-center space-x-2">
                                                            <button
                                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                                className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition-colors duration-200"
                                                                disabled={quantity <= 1}
                                                            >
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                                                </svg>
                                                            </button>
                                                            <span className="w-8 text-center font-medium text-gray-900">{quantity}</span>
                                                            <button
                                                                onClick={() => setQuantity(quantity + 1)}
                                                                className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center hover:bg-amber-200 transition-colors duration-200"
                                                            >
                                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                                                </svg>
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Action Buttons */}
                                                <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 mt-4">
                                                    <button
                                                        onClick={handleAddToCart}
                                                        disabled={!product.in_stock || addedToCart}
                                                        className={`relative flex-1 py-3 px-6 rounded-xl font-medium shadow-lg transition-all duration-500 ${
                                                            addedToCart
                                                                ? 'bg-emerald-600 text-white' 
                                                                : 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white hover:shadow-xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed'
                                                        }`}
                                                    >
                                                        {/* Ornamental corners for button */}
                                                        <div className="absolute top-1 left-1 w-3 h-3 border-t border-l border-white/30 rounded-tl-sm"></div>
                                                        <div className="absolute top-1 right-1 w-3 h-3 border-t border-r border-white/30 rounded-tr-sm"></div>
                                                        <div className="absolute bottom-1 left-1 w-3 h-3 border-b border-l border-white/30 rounded-bl-sm"></div>
                                                        <div className="absolute bottom-1 right-1 w-3 h-3 border-b border-r border-white/30 rounded-br-sm"></div>
                                                        
                                                        <div className="flex items-center justify-center">
                                                            {addedToCart ? (
                                                                <>
                                                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                    <span>Ajouté au panier</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                                    </svg>
                                                                    <span>Ajouter au panier</span>
                                                                </>
                                                            )}
                                                        </div>
                                                    </button>
                                                    
                                                    <button
                                                        onClick={() => toggleWishlist(product)}
                                                        className={`p-3 rounded-xl transition-all duration-300 flex items-center justify-center ${
                                                            isInWishlist(product.id)
                                                                ? 'bg-red-50 text-red-500 border-2 border-red-300'
                                                                : 'bg-amber-50 text-amber-700 border-2 border-amber-200/50 hover:bg-amber-100'
                                                        }`}
                                                        title={isInWishlist(product.id) ? "Retirer des favoris" : "Ajouter aux favoris"}
                                                    >
                                                        <svg className="w-6 h-6" fill={isInWishlist(product.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                        </svg>
                                                    </button>
                                                </div>

                                                {/* View Full Details Link with Moroccan styling */}
                                                <Link
                                                    href={route('products.show', product.id)}
                                                    className="block text-center py-3 mt-4 text-amber-600 hover:text-amber-700 font-medium transition-all duration-200 group"
                                                >
                                                    <div className="flex items-center justify-center gap-2">
                                                        <span>Voir tous les détails</span>
                                                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                        </svg>
                                                    </div>
                                                    
                                                    <div className="mt-1.5 w-full h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                </Link>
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
