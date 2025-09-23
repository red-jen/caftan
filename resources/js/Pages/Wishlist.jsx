import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useCart } from '@/Contexts/CartContext';

export default function Wishlist({ auth }) {
    const { wishlist, removeFromWishlist, addToCart } = useCart();

    const handleAddToCart = (product) => {
        addToCart(product, { quantity: 1, type: 'buy' });
    };

    return (
        <MainLayout auth={auth} title="Wishlist - Maison Ensemble">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 font-serif mb-4">
                        Your <span className="text-amber-600">Wishlist</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Save your favorite caftans and come back to them later
                    </p>
                </div>

                {wishlist.length === 0 ? (
                    /* Empty State */
                    <div className="text-center py-16">
                        <div className="w-32 h-32 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full mx-auto mb-8 flex items-center justify-center">
                            <svg className="w-16 h-16 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Your wishlist is empty</h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            Discover beautiful caftans and add them to your wishlist to save for later.
                        </p>
                        <Link
                            href="/products"
                            className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-semibold hover:from-amber-700 hover:to-orange-700 transition-all duration-300 transform hover:scale-105"
                        >
                            Browse Collection
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                ) : (
                    /* Wishlist Items */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {wishlist.map((product) => (
                            <div key={product.id} className="group relative">
                                <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                    {/* Product Image */}
                                    <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                                        {product.main_image || (product.images && product.images[0]) ? (
                                            <img
                                                src={`/storage/${product.main_image || product.images[0]}`}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center">
                                                <div className="text-center">
                                                    <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                                                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                        </svg>
                                                    </div>
                                                    <p className="text-amber-600 font-medium">No Image</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Remove from Wishlist Button */}
                                        <button
                                            onClick={() => removeFromWishlist(product.id)}
                                            className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-red-500 hover:bg-white hover:text-red-600 transition-all duration-300 opacity-0 group-hover:opacity-100"
                                        >
                                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                            </svg>
                                        </button>
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-6">
                                        <div className="mb-2">
                                            <span className="text-sm text-amber-600 font-medium">{product.category || 'Uncategorized'}</span>
                                        </div>
                                        <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                                            {product.name || 'Untitled Product'}
                                        </h3>
                                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                                            {product.description || 'No description available'}
                                        </p>
                                        
                                        {/* Pricing */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <div className="text-2xl font-bold text-gray-900">
                                                    {product.price ? `$${product.price}` : 'Price on request'}
                                                </div>
                                                {product.rental_price && (
                                                    <div className="text-sm text-gray-500">
                                                        Rent: ${product.rental_price}/day
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {/* Availability */}
                                            <div className="text-right">
                                                <div className={`text-sm font-medium ${
                                                    (product.stock_quantity || 0) > 0 ? 'text-green-600' : 'text-red-600'
                                                }`}>
                                                    {(product.stock_quantity || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="grid grid-cols-2 gap-3">
                                            <Link
                                                href={`/products/${product.id}`}
                                                className="text-center px-4 py-2 border-2 border-amber-600 text-amber-600 rounded-full font-medium hover:bg-amber-50 transition-all duration-300"
                                            >
                                                View Details
                                            </Link>
                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                disabled={(product.stock_quantity || 0) === 0}
                                                className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300"
                                            >
                                                {(product.stock_quantity || 0) > 0 ? 'Add to Cart' : 'Out of Stock'}
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
