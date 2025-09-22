import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { useCart } from '@/Contexts/CartContext';

export default function ProductShow({ auth, product, relatedProducts }) {
    const [selectedImage, setSelectedImage] = useState(
        product.main_image || (product.images && product.images[0]) || null
    );
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [rentalDays, setRentalDays] = useState(1);
    const [purchaseType, setPurchaseType] = useState('buy'); // 'buy' or 'rent'
    const [showAddedMessage, setShowAddedMessage] = useState(false);

    const { addToCart, toggleWishlist, isInWishlist } = useCart();

    const sizes = product.sizes || [];
    const colors = product.colors || [];

    // Helper function to get image URL
    const getImageUrl = (imagePath) => {
        if (!imagePath) return null;
        if (imagePath.startsWith('http')) return imagePath;
        return `/storage/${imagePath}`;
    };

    const totalPrice = purchaseType === 'buy' 
        ? ((product.sale_price || product.price) * quantity)
        : (product.rental_price * rentalDays);

    const handleAddToCart = () => {
        addToCart(product, {
            size: selectedSize,
            color: selectedColor,
            type: purchaseType,
            quantity: purchaseType === 'buy' ? quantity : 1,
            rentalDays: purchaseType === 'rent' ? rentalDays : 1
        });
        
        setShowAddedMessage(true);
        setTimeout(() => setShowAddedMessage(false), 3000);
    };

    const handleToggleWishlist = () => {
        toggleWishlist(product);
    };

    return (
        <MainLayout auth={auth} title={`${product.name} - Maison Ensemble`}>
            
            <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
                {/* Breadcrumb */}
                <div className="bg-white border-b border-gray-200">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                        <nav className="flex items-center space-x-2 text-sm">
                            <Link href="/" className="text-gray-500 hover:text-amber-600 transition-colors duration-300">
                                Home
                            </Link>
                            <span className="text-gray-400">/</span>
                            <Link href="/products" className="text-gray-500 hover:text-amber-600 transition-colors duration-300">
                                Products
                            </Link>
                            <span className="text-gray-400">/</span>
                            <span className="text-gray-900 font-medium">{product.name}</span>
                        </nav>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Product Images */}
                        <div className="space-y-6">
                            {/* Main Image */}
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-amber-100 to-orange-100 shadow-2xl">
                                {selectedImage ? (
                                    <img
                                        src={`/storage/${selectedImage}`}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="w-24 h-24 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                                                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                            <p className="text-amber-600 font-medium text-lg">No Image Available</p>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Thumbnail Gallery */}
                            {product.images && product.images.length > 1 && (
                                <div className="grid grid-cols-4 gap-4">
                                    {product.images.map((image, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedImage(image)}
                                            className={`aspect-square rounded-2xl overflow-hidden border-3 transition-all duration-300 ${
                                                selectedImage === image
                                                    ? 'border-amber-500 ring-4 ring-amber-200'
                                                    : 'border-gray-200 hover:border-amber-300'
                                            }`}
                                        >
                                            <img
                                                src={getImageUrl(image)}
                                                alt={`${product.name} ${index + 1}`}
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Details */}
                        <div className="space-y-8">
                            {/* Header */}
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                        {product.category}
                                    </span>
                                    {product.is_featured && (
                                        <span className="bg-gradient-to-r from-purple-500 to-pink-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                                            Featured
                                        </span>
                                    )}
                                </div>
                                <h1 className="text-4xl font-bold text-gray-900 font-serif mb-4">
                                    {product.name}
                                </h1>
                                <p className="text-xl text-gray-600 leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            {/* Pricing */}
                            <div className="bg-white rounded-3xl p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-2xl font-bold text-gray-900">Pricing Options</h3>
                                </div>
                                
                                <div className="grid gap-4">
                                    {(product.sale_price || product.price) && (
                                        <label className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                                            purchaseType === 'buy' 
                                                ? 'border-amber-500 bg-amber-50' 
                                                : 'border-gray-200 hover:border-amber-300'
                                        }`}>
                                            <input
                                                type="radio"
                                                name="purchaseType"
                                                value="buy"
                                                checked={purchaseType === 'buy'}
                                                onChange={(e) => setPurchaseType(e.target.value)}
                                                className="sr-only"
                                            />
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-semibold text-gray-900">Purchase</div>
                                                    <div className="text-sm text-gray-600">Own it forever</div>
                                                </div>
                                                <div className="text-2xl font-bold text-amber-600">
                                                    ${product.sale_price || product.price}
                                                </div>
                                            </div>
                                        </label>
                                    )}

                                    {product.rental_price && (
                                        <label className={`p-4 rounded-2xl border-2 cursor-pointer transition-all duration-300 ${
                                            purchaseType === 'rent' 
                                                ? 'border-amber-500 bg-amber-50' 
                                                : 'border-gray-200 hover:border-amber-300'
                                        }`}>
                                            <input
                                                type="radio"
                                                name="purchaseType"
                                                value="rent"
                                                checked={purchaseType === 'rent'}
                                                onChange={(e) => setPurchaseType(e.target.value)}
                                                className="sr-only"
                                            />
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="font-semibold text-gray-900">Rental</div>
                                                    <div className="text-sm text-gray-600">Perfect for special occasions</div>
                                                </div>
                                                <div className="text-2xl font-bold text-amber-600">
                                                    ${product.rental_price}/day
                                                </div>
                                            </div>
                                        </label>
                                    )}
                                </div>
                            </div>

                            {/* Options */}
                            <div className="space-y-6">
                                {/* Size Selection */}
                                {sizes.length > 0 && (
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Size</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {sizes.map((size) => (
                                                <button
                                                    key={size}
                                                    onClick={() => setSelectedSize(size)}
                                                    className={`px-6 py-3 rounded-2xl border-2 font-medium transition-all duration-300 ${
                                                        selectedSize === size
                                                            ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                            : 'border-gray-200 text-gray-700 hover:border-amber-300'
                                                    }`}
                                                >
                                                    {size}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Color Selection */}
                                {colors.length > 0 && (
                                    <div>
                                        <h4 className="text-lg font-semibold text-gray-900 mb-3">Color</h4>
                                        <div className="flex flex-wrap gap-3">
                                            {colors.map((color) => (
                                                <button
                                                    key={color}
                                                    onClick={() => setSelectedColor(color)}
                                                    className={`px-6 py-3 rounded-2xl border-2 font-medium transition-all duration-300 ${
                                                        selectedColor === color
                                                            ? 'border-amber-500 bg-amber-50 text-amber-700'
                                                            : 'border-gray-200 text-gray-700 hover:border-amber-300'
                                                    }`}
                                                >
                                                    {color}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Quantity/Days */}
                                <div className="grid grid-cols-2 gap-4">
                                    {purchaseType === 'buy' ? (
                                        <div>
                                            <label className="block text-lg font-semibold text-gray-900 mb-3">
                                                Quantity
                                            </label>
                                            <div className="flex items-center border border-gray-300 rounded-2xl">
                                                <button
                                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                    className="px-4 py-3 text-gray-600 hover:text-amber-600 transition-colors duration-300"
                                                >
                                                    −
                                                </button>
                                                <span className="flex-1 text-center py-3 font-semibold">
                                                    {quantity}
                                                </span>
                                                <button
                                                    onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
                                                    className="px-4 py-3 text-gray-600 hover:text-amber-600 transition-colors duration-300"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <label className="block text-lg font-semibold text-gray-900 mb-3">
                                                Rental Days
                                            </label>
                                            <div className="flex items-center border border-gray-300 rounded-2xl">
                                                <button
                                                    onClick={() => setRentalDays(Math.max(1, rentalDays - 1))}
                                                    className="px-4 py-3 text-gray-600 hover:text-amber-600 transition-colors duration-300"
                                                >
                                                    −
                                                </button>
                                                <span className="flex-1 text-center py-3 font-semibold">
                                                    {rentalDays}
                                                </span>
                                                <button
                                                    onClick={() => setRentalDays(rentalDays + 1)}
                                                    className="px-4 py-3 text-gray-600 hover:text-amber-600 transition-colors duration-300"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    )}

                                    {/* Stock Status */}
                                    <div>
                                        <label className="block text-lg font-semibold text-gray-900 mb-3">
                                            Availability
                                        </label>
                                        <div className={`px-4 py-3 rounded-2xl text-center font-semibold ${
                                            product.stock_quantity > 0
                                                ? 'bg-green-100 text-green-800'
                                                : 'bg-red-100 text-red-800'
                                        }`}>
                                            {product.stock_quantity > 0 
                                                ? `${product.stock_quantity} in stock`
                                                : 'Out of stock'
                                            }
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Total Price & Actions */}
                            <div className="bg-white rounded-3xl p-6 shadow-xl">
                                <div className="flex items-center justify-between mb-6">
                                    <span className="text-lg font-semibold text-gray-900">Total:</span>
                                    <span className="text-3xl font-bold text-amber-600">
                                        ${totalPrice?.toFixed(2) || '0.00'}
                                    </span>
                                </div>
                                
                                <div className="grid gap-4">
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={product.stock_quantity === 0}
                                        className="w-full bg-gradient-to-r from-amber-600 to-orange-600 text-white py-4 rounded-2xl font-semibold text-lg hover:from-amber-700 hover:to-orange-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                                    >
                                        {product.stock_quantity > 0 
                                            ? (purchaseType === 'buy' ? 'Add to Cart' : 'Rent Now')
                                            : 'Out of Stock'
                                        }
                                    </button>
                                    
                                    <button 
                                        onClick={handleToggleWishlist}
                                        className={`w-full border-2 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 ${
                                            isInWishlist(product.id)
                                                ? 'border-red-500 bg-red-50 text-red-600 hover:bg-red-100'
                                                : 'border-amber-600 text-amber-600 hover:bg-amber-50'
                                        }`}
                                    >
                                        {isInWishlist(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
                                    </button>
                                </div>

                                {/* Success Message */}
                                {showAddedMessage && (
                                    <div className="bg-green-50 border border-green-200 rounded-2xl p-4">
                                        <div className="flex items-center">
                                            <svg className="w-5 h-5 text-green-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            <span className="text-green-800 font-medium">Added to cart successfully!</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Product Details */}
                            <div className="bg-white rounded-3xl p-6 shadow-xl">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Product Details</h3>
                                <div className="grid gap-4 text-sm">
                                    {product.material && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Material:</span>
                                            <span className="font-medium text-gray-900">{product.material}</span>
                                        </div>
                                    )}
                                    {product.pattern && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Pattern:</span>
                                            <span className="font-medium text-gray-900">{product.pattern}</span>
                                        </div>
                                    )}
                                    {product.occasion && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Occasion:</span>
                                            <span className="font-medium text-gray-900">{product.occasion}</span>
                                        </div>
                                    )}
                                    {product.care_instructions && (
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Care:</span>
                                            <span className="font-medium text-gray-900">{product.care_instructions}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Related Products */}
                    {relatedProducts.length > 0 && (
                        <div className="mt-20">
                            <h2 className="text-3xl font-bold text-gray-900 font-serif text-center mb-12">
                                You Might Also <span className="text-amber-600">Like</span>
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                                {relatedProducts.map((relatedProduct) => (
                                    <Link
                                        key={relatedProduct.id}
                                        href={`/products/${relatedProduct.id}`}
                                        className="group"
                                    >
                                        <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                                            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                                                {relatedProduct.main_image || (relatedProduct.images && relatedProduct.images[0]) ? (
                                                    <img
                                                        src={getImageUrl(relatedProduct.main_image || relatedProduct.images[0])}
                                                        alt={relatedProduct.name}
                                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                                        onError={(e) => {
                                                            e.target.style.display = 'none';
                                                            e.target.nextElementSibling.style.display = 'flex';
                                                        }}
                                                    />
                                                ) : null}
                                                <div className={`w-full h-full flex items-center justify-center ${
                                                    (relatedProduct.main_image || (relatedProduct.images && relatedProduct.images[0])) ? 'hidden' : 'flex'
                                                }`}>
                                                    <div className="text-center">
                                                        <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                                                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2v12a2 2 0 002 2z" />
                                                            </svg>
                                                        </div>
                                                        <p className="text-amber-600 font-medium">No Image</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-6">
                                                <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-amber-600 transition-colors duration-300">
                                                    {relatedProduct.name}
                                                </h3>
                                                <div className="text-xl font-bold text-amber-600">
                                                    ${relatedProduct.price}
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </MainLayout>
    );
}
