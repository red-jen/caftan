import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useState, useMemo } from 'react';

export default function Collection({ auth, products, categories, current_category }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('featured');
    const [viewMode, setViewMode] = useState('grid');
    
    // Filter and sort products based on search and sort options
    const filteredAndSortedProducts = useMemo(() => {
        if (!products) return [];
        
        let filtered = products;
        
        // Apply search filter
        if (searchTerm) {
            filtered = products.filter(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }
        
        // Apply sorting
        return [...filtered].sort((a, b) => {
            switch (sortBy) {
                case 'price_low':
                    const priceA = a.sale_price || a.rental_price || 0;
                    const priceB = b.sale_price || b.rental_price || 0;
                    return priceA - priceB;
                case 'price_high':
                    const priceHighA = a.sale_price || a.rental_price || 0;
                    const priceHighB = b.sale_price || b.rental_price || 0;
                    return priceHighB - priceHighA;
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'featured':
                default:
                    if (a.is_featured && !b.is_featured) return -1;
                    if (!a.is_featured && b.is_featured) return 1;
                    return 0;
            }
        });
    }, [products, searchTerm, sortBy]);

    return (
        <MainLayout auth={auth} title="Collection - Maison Ensemble">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Enhanced Header */}
                <div className="text-center mb-16">
                    {/* Traditional Moroccan divider */}
                    <div className="inline-flex items-center gap-4 mb-8">
                        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
                        <span className="text-amber-600 text-sm tracking-[0.3em] uppercase font-medium">Artisanat d'Exception</span>
                        <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent"></div>
                    </div>
                    
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 font-serif mb-8 leading-tight">
                        <span className="block text-2xl text-gray-700 mb-2">Notre</span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 animate-gradient">
                            Collection
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Découvrez notre gamme exquise de caftans marocains authentiques,
                        chaque pièce soigneusement confectionnée par des maîtres artisans
                    </p>
                    
                    {/* Simple decorative divider */}
                    <div className="flex justify-center mt-8">
                        <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent"></div>
                        <div className="w-2 h-2 bg-amber-400/30 rounded-full mx-2 mt-[-4px]"></div>
                        <div className="w-24 h-px bg-gradient-to-r from-amber-300 via-transparent to-transparent"></div>
                    </div>
                </div>

                {/* Enhanced Search and Sort Section */}
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl p-6 sm:p-8 mb-12 overflow-hidden border border-amber-200/30">
                    {/* Corner ornaments */}
                    <div className="absolute top-2 left-2 w-8 h-8 border-l-2 border-t-2 border-amber-400/30 rounded-tl-xl"></div>
                    <div className="absolute top-2 right-2 w-8 h-8 border-r-2 border-t-2 border-amber-400/30 rounded-tr-xl"></div>
                    <div className="absolute bottom-2 left-2 w-8 h-8 border-l-2 border-b-2 border-amber-400/30 rounded-bl-xl"></div>
                    <div className="absolute bottom-2 right-2 w-8 h-8 border-r-2 border-b-2 border-amber-400/30 rounded-br-xl"></div>

                    <div className="relative flex flex-col lg:flex-row gap-6 items-center justify-between">
                        {/* Enhanced Search Bar */}
                        <div className="relative flex-1 max-w-md w-full">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Rechercher des caftans..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="block w-full pl-12 pr-10 py-3.5 border border-amber-200/50 rounded-2xl leading-5 bg-white/70 backdrop-blur-sm placeholder-amber-700/50 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 transition-all duration-300"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <svg className="h-5 w-5 text-amber-500 hover:text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}
                        </div>

                        {/* Enhanced Sort Options */}
                        <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                            <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-amber-700">Trier par:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="border border-amber-200/50 rounded-xl px-4 py-2.5 bg-white/70 backdrop-blur-sm text-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500/30 focus:border-amber-400 transition-all duration-300 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTQgNmw0IDQgNC00IiBzdHJva2U9IiNkOTc3MDYiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+')] bg-[length:16px_16px] bg-no-repeat bg-[right_12px_center] pl-4 pr-10"
                                >
                                    <option value="featured">Mis en avant</option>
                                    <option value="name">Nom A-Z</option>
                                    <option value="price_low">Prix: Bas à Haut</option>
                                    <option value="price_high">Prix: Haut à Bas</option>
                                </select>
                            </div>

                            {/* Results Count */}
                            <div className="text-sm text-amber-700 font-medium bg-amber-50/50 px-4 py-2 rounded-xl border border-amber-200/30">
                                {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? 'caftan trouvé' : 'caftans trouvés'}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Enhanced Category Filter */}
                {categories && categories.length > 0 && (
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16">
                        {categories.map((category) => (
                            <Link
                                key={category.slug}
                                href={category.slug === 'all' ? route('collection') : route('collection.category', category.slug)}
                                className={`group relative px-6 py-3 rounded-xl font-medium transition-all duration-500 ${
                                    current_category === category.slug
                                        ? 'bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white shadow-lg transform -rotate-1 scale-105' 
                                        : 'bg-white/80 backdrop-blur-sm text-amber-700 hover:bg-amber-50 hover:text-amber-600 hover:scale-105 shadow-md hover:shadow-lg'
                                }`}
                            >
                                {/* Decorative corner for active category */}
                                {current_category === category.slug && (
                                    <>
                                        <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-white/40 rounded-tl-md"></div>
                                        <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-white/40 rounded-tr-md"></div>
                                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-white/40 rounded-bl-md"></div>
                                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-white/40 rounded-br-md"></div>
                                    </>
                                )}
                                
                                <div className="flex items-center gap-2">
                                    <span>{category.name}</span>
                                    <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs ${
                                        current_category === category.slug
                                            ? 'bg-white/20 text-white'
                                            : 'bg-amber-100 text-amber-700 group-hover:bg-amber-200'
                                    }`}>
                                        {category.count}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {/* Products Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredAndSortedProducts.map((product) => (
                        <div
                            key={product.id}
                            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                        >
                            {/* Product Image */}
                            <div className="relative h-80 bg-gray-50 flex items-center justify-center">
                                {product.main_image_url ? (
                                    <img 
                                        src={product.main_image_url} 
                                        alt={product.name}
                                        className="max-w-full max-h-full object-contain rounded-t-2xl"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-gray-500">
                                        No image available
                                    </div>
                                )}
                                
                                {/* Category badge */}
                                <div className="absolute top-4 right-4">
                                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-xs font-medium text-gray-700">
                                        {product.category}
                                    </span>
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {product.name}
                                </h3>
                                
                                <p className="text-gray-600 mb-4 text-sm">
                                    {product.description}
                                </p>
                                
                                {/* Price and CTA */}
                                <div className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        {product.rental_price && (
                                            <div className="text-lg font-semibold text-gray-800">
                                                ${product.rental_price}/day
                                            </div>
                                        )}
                                        {!product.rental_price && (
                                            <div className="text-lg font-semibold text-gray-800">Price on request</div>
                                        )}
                                        {product.in_stock ? (
                                            <span className="text-xs text-gray-500 font-medium">Available</span>
                                        ) : (
                                            <span className="text-xs text-gray-400 font-medium">Out of Stock</span>
                                        )}
                                    </div>
                                    <div>
                                        <Link
                                            href={route('products.show', product.id)}
                                            className="px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white rounded-lg transition-all duration-300 text-sm font-medium"
                                        >
                                            See Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredAndSortedProducts.length === 0 && (
                    <div className="text-center py-20">
                        <div className="text-6xl mb-4 opacity-30">
                            👘
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            Aucun produit trouvé
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Essayez de modifier vos critères de recherche.
                        </p>
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                Effacer la recherche
                            </button>
                        )}
                    </div>
                )}
            </div>
        </MainLayout>
    );
}
