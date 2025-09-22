import { Link } from '@inertiajs/react';

export default function MoroccanProductCard({ product, className = "" }) {
    return (
        <div className={`moroccan-card group hover-lift ${className}`}>
            <div className="relative aspect-[3/4] overflow-hidden">
                {product.main_image ? (
                    <img
                        src={`/storage/${product.main_image}`}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-caftan-100 to-royal-100 flex items-center justify-center caftan-pattern">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-caftan-500 to-royal-500 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
                                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <p className="text-caftan-600 font-bold text-lg">QeftAN</p>
                            <p className="text-caftan-500 text-sm">Moroccan Caftan</p>
                        </div>
                    </div>
                )}
                
                {/* Overlay with Moroccan pattern */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
                    <div className="text-center">
                        <Link
                            href={`/products/${product.id}`}
                            className="bg-white text-caftan-900 px-6 py-3 rounded-full font-semibold hover:bg-caftan-50 transition-colors duration-300 shadow-lg"
                        >
                            View Details
                        </Link>
                    </div>
                </div>
                
                {/* Moroccan decorative corner */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-gradient-to-br from-caftan-500/20 to-royal-500/20 rounded-full flex items-center justify-center">
                    <div className="w-6 h-6 border-2 border-caftan-500 rounded-full"></div>
                </div>
                
                {/* Premium Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-gold-500 to-caftan-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    Premium
                </div>
            </div>
            
            <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif">{product.name}</h3>
                <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        {product.sale_price && (
                            <div className="text-lg font-bold royal-text">
                                Buy: ${product.sale_price}
                            </div>
                        )}
                        {product.rental_price && product.is_rental && (
                            <div className="space-y-1">
                                <div className="text-sm text-indigo-600 font-semibold">
                                    ${product.rental_price}/day
                                </div>
                                <div className="text-lg font-bold text-indigo-700">
                                    3 days: ${(product.rental_price * 3).toFixed(2)}
                                </div>
                            </div>
                        )}
                        {!product.sale_price && !product.rental_price && (
                            <div className="text-lg font-bold royal-text">Price on request</div>
                        )}
                    </div>
                    <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                        ))}
                    </div>
                </div>
                
                {/* Quick Actions */}
                <div className="mt-4 space-y-2">
                    {product.is_rental ? (
                        <div className="grid grid-cols-2 gap-2">
                            <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-2 px-3 rounded-full text-sm font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300">
                                Buy
                            </button>
                            <button className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-2 px-3 rounded-full text-sm font-semibold hover:from-indigo-600 hover:to-purple-600 transition-all duration-300">
                                Rent
                            </button>
                        </div>
                    ) : (
                        <div className="flex space-x-2">
                            <button className="flex-1 bg-gradient-to-r from-caftan-500 to-moroccan-500 text-white py-2 px-4 rounded-full text-sm font-semibold hover:from-caftan-600 hover:to-moroccan-600 transition-all duration-300">
                                Add to Cart
                            </button>
                            <button className="p-2 border border-caftan-300 text-caftan-600 rounded-full hover:bg-caftan-50 transition-colors duration-300">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
