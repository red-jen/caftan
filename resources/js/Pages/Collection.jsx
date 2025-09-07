import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import QuickViewModal from '@/Components/QuickViewModal';
import { useState, useMemo } from 'react';

export default function Collection({ auth, products, categories, current_category }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('featured');
    const [quickViewProduct, setQuickViewProduct] = useState(null);
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
    
    // Filter and sort products based on search and sort options
    const filteredAndSortedProducts = useMemo(() => {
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
                    return a.price - b.price;
                case 'price_high':
                    return b.price - a.price;
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'featured':
                default:
                    if (a.featured && !b.featured) return -1;
                    if (!a.featured && b.featured) return 1;
                    return 0;
            }
        });
    }, [products, searchTerm, sortBy]);

    const openQuickView = (product) => {
        setQuickViewProduct(product);
        setIsQuickViewOpen(true);
    };

    const closeQuickView = () => {
        setIsQuickViewOpen(false);
        setQuickViewProduct(null);
    };

    return (
        <MainLayout auth={auth} title="Collection - QeftAN">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold text-gray-900 font-serif mb-4">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">Collection</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover our exquisite range of authentic Moroccan caftans, each piece carefully crafted by skilled artisans
                    </p>
                </div>

                {/* Search and Sort Section */}
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
                    <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
                        {/* Search Bar */}
                        <div className="relative flex-1 max-w-md">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                placeholder="Search caftans..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                            />
                            {searchTerm && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                    <svg className="h-4 w-4 text-gray-400 hover:text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            )}
                        </div>

                        {/* Sort Options */}
                        <div className="flex items-center space-x-4">
                            {/* View Mode Toggle */}
                            <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-md transition-all duration-200 ${
                                        viewMode === 'grid' 
                                            ? 'bg-white shadow-sm text-amber-600' 
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                    title="Grid View"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3 3h7v7H3V3zm11 0h7v7h-7V3zM3 14h7v7H3v-7zm11 0h7v7h-7v-7z"/>
                                    </svg>
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-md transition-all duration-200 ${
                                        viewMode === 'list' 
                                            ? 'bg-white shadow-sm text-amber-600' 
                                            : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                    title="List View"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z"/>
                                    </svg>
                                </button>
                            </div>

                            <div className="flex items-center space-x-2">
                                <span className="text-sm font-medium text-gray-700">Sort by:</span>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="border border-gray-300 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all duration-300"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="name">Name A-Z</option>
                                    <option value="price_low">Price: Low to High</option>
                                    <option value="price_high">Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="text-sm text-gray-600">
                            {filteredAndSortedProducts.length} {filteredAndSortedProducts.length === 1 ? 'product' : 'products'} found
                        </div>
                    </div>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <Link
                            key={category.slug}
                            href={category.slug === 'all' ? route('collection') : route('collection.category', category.slug)}
                            className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                                current_category === category.slug
                                    ? 'bg-gradient-to-r from-amber-600 to-orange-600 text-white shadow-lg'
                                    : 'bg-white text-gray-700 hover:bg-amber-50 hover:text-amber-600 shadow-md hover:shadow-lg'
                            }`}
                        >
                            {category.name} ({category.count})
                        </Link>
                    ))}
                </div>

                {/* Products Grid */}
                <div className={`${viewMode === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}`}>
                    {filteredAndSortedProducts.map((product) => (
                        <div
                            key={product.id}
                            className={`group bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 ${
                                product.featured ? 'ring-2 ring-gradient-to-r ring-amber-400 ring-opacity-50' : ''
                            } ${viewMode === 'list' ? 'flex' : ''}`}
                        >
                            {/* Special styling for featured Takchitas */}
                            {product.featured && product.name.includes('Takchitas') && (
                                <div className="absolute top-2 left-2 z-10">
                                    <div className="bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">
                                        ✨ Takchitas Collection
                                    </div>
                                </div>
                            )}
                            {/* Product Image */}
                            <div className={`relative bg-gradient-to-br from-gray-900 via-gray-800 to-black overflow-hidden ${
                                viewMode === 'list' ? 'w-64 h-48' : 'h-80'
                            }`}>
                                {/* Display actual product image if available */}
                                {product.main_image_url ? (
                                    <img 
                                        src={product.main_image_url} 
                                        alt={product.name}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                                        onError={(e) => {
                                            // Fallback to elegant silhouette if image fails to load
                                            e.target.style.display = 'none';
                                            e.target.nextElementSibling.style.display = 'block';
                                        }}
                                    />
                                ) : null}
                                
                                {/* Fallback elegant silhouette - always rendered but hidden if image loads */}
                                <div className={`absolute inset-0 ${product.main_image_url ? 'hidden' : 'block'}`} id={`fallback-${product.id}`}>
                                    {/* Elegant fabric texture background */}
                                    <div className="absolute inset-0 opacity-10">
                                        <svg viewBox="0 0 400 400" className="w-full h-full">
                                            <defs>
                                                <pattern id={`pattern-${product.id}`} x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                                    <path d="M0,20 Q10,10 20,20 T40,20" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.3"/>
                                                    <path d="M0,30 Q10,25 20,30 T40,30" stroke="#f59e0b" strokeWidth="0.5" fill="none" opacity="0.2"/>
                                                </pattern>
                                            </defs>
                                            <rect width="400" height="400" fill={`url(#pattern-${product.id})`}/>
                                        </svg>
                                    </div>
                                    
                                    {/* Elegant caftan silhouette */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="relative">
                                            {/* Main caftan shape */}
                                            <div className={`relative ${viewMode === 'list' ? 'w-24 h-40' : 'w-32 h-64'}`}>
                                                {/* Caftan body */}
                                                <div className={`absolute top-6 left-1/2 transform -translate-x-1/2 bg-gradient-to-b from-amber-600 via-amber-700 to-amber-800 rounded-t-3xl rounded-b-full opacity-80 shadow-2xl ${
                                                    viewMode === 'list' ? 'w-18 h-32' : 'w-24 h-48'
                                                }`}>
                                                    {/* Golden embroidery lines */}
                                                    <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60 h-1 ${
                                                        viewMode === 'list' ? 'w-12' : 'w-16'
                                                    }`}></div>
                                                    <div className={`absolute top-8 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60 h-1 ${
                                                        viewMode === 'list' ? 'w-8' : 'w-12'
                                                    }`}></div>
                                                    <div className={`absolute top-12 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-60 h-1 ${
                                                        viewMode === 'list' ? 'w-10' : 'w-14'
                                                    }`}></div>
                                                </div>
                                                
                                                {/* Sleeves */}
                                                <div className={`absolute top-6 left-0 bg-gradient-to-b from-amber-600 to-amber-700 rounded-l-full opacity-70 transform -rotate-12 ${
                                                    viewMode === 'list' ? 'w-6 h-12' : 'w-8 h-16'
                                                }`}></div>
                                                <div className={`absolute top-6 right-0 bg-gradient-to-b from-amber-600 to-amber-700 rounded-r-full opacity-70 transform rotate-12 ${
                                                    viewMode === 'list' ? 'w-6 h-12' : 'w-8 h-16'
                                                }`}></div>
                                                
                                                {/* Neckline */}
                                                <div className={`absolute top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-b from-amber-500 to-amber-600 rounded-b-lg opacity-60 ${
                                                    viewMode === 'list' ? 'w-4 h-3' : 'w-6 h-4'
                                                }`}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Gradient overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20"></div>
                                
                                {/* Category badge */}
                                <div className="absolute top-4 right-4">
                                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-gray-700 border border-white/20">
                                        {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                                    </span>
                                </div>
                                
                                {/* Quality badge */}
                                <div className="absolute top-4 left-4">
                                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                        </svg>
                                    </div>
                                </div>
                                
                                {/* Hover effect overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-amber-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </div>

                            {/* Product Info */}
                            <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                                <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif group-hover:text-amber-600 transition-colors duration-300">
                                    {product.name}
                                </h3>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                                    {product.description}
                                </p>
                                
                                {/* Colors */}
                                <div className="flex items-center space-x-2 mb-4">
                                    <span className="text-sm text-gray-500">Colors:</span>
                                    {product.colors.map((color, index) => (
                                        <div
                                            key={index}
                                            className="w-4 h-4 rounded-full border border-gray-300 shadow-sm hover:scale-110 transition-transform duration-200"
                                            style={{
                                                backgroundColor: 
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
                                                    color === 'gray' ? '#6b7280' : '#d1d5db'
                                            }}
                                            title={color.replace('-', ' ').toUpperCase()}
                                        ></div>
                                    ))}
                                </div>

                                {/* Materials for Royal Collection */}
                                {product.category === 'royal' && product.materials && (
                                    <div className="mb-4">
                                        <div className="flex flex-wrap gap-1">
                                            {product.materials.slice(0, 2).map((material, index) => (
                                                <span
                                                    key={index}
                                                    className="inline-block px-2 py-1 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 text-xs font-medium rounded-full"
                                                >
                                                    {material}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Featured badge */}
                                {product.featured && (
                                    <div className="mb-3">
                                        <span className="inline-flex items-center px-2 py-1 bg-gradient-to-r from-yellow-400 to-amber-500 text-white text-xs font-bold rounded-full shadow-lg">
                                            ⭐ Featured
                                        </span>
                                    </div>
                                )}

                                {/* Price and CTA */}
                                <div className="flex items-center justify-between">
                                    <div>
                                        <span className="text-2xl font-bold text-amber-600">${product.price}</span>
                                        {product.in_stock && (
                                            <span className="ml-2 text-sm text-green-600 font-medium">In Stock</span>
                                        )}
                                    </div>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => openQuickView(product)}
                                            className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                                            title="Quick View"
                                        >
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        </button>
                                        <Link
                                            href={route('products.show', product.id)}
                                            className="px-4 py-2 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                                        >
                                            Details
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
                            {searchTerm ? '�' : '�👘'}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {searchTerm ? 'No results found' : 'No products found'}
                        </h3>
                        <p className="text-gray-600 mb-6">
                            {searchTerm 
                                ? `No products match "${searchTerm}". Try a different search term.`
                                : 'Try selecting a different category or check back later.'
                            }
                        </p>
                        {searchTerm ? (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                Clear Search
                            </button>
                        ) : (
                            <Link
                                href={route('collection')}
                                className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                            >
                                View All Products
                            </Link>
                        )}
                    </div>
                )}
            </div>

            {/* Quick View Modal */}
            <QuickViewModal
                isOpen={isQuickViewOpen}
                onClose={closeQuickView}
                product={quickViewProduct}
            />
        </MainLayout>
    );
}
