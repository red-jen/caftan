import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';

export default function Product({ auth, product_id }) {
    const [purchaseType, setPurchaseType] = useState('buy'); // 'buy' or 'rent'
    const [rentalDays, setRentalDays] = useState(3);
    const [selectedColor, setSelectedColor] = useState('');
    const [selectedSize, setSelectedSize] = useState('');

    // Mock product data - in real app this would come from the controller
    const product = {
        id: 1,
        name: 'Takchitas Royal Black',
        description: 'Exquisite black silk caftan with intricate gold embroidery and traditional Moroccan patterns. This masterpiece represents the pinnacle of Moroccan craftsmanship, featuring hand-sewn details and premium materials.',
        sale_price: 450.99,
        rental_price: 75.00, // per day
        security_deposit: 200.00,
        category: 'royal',
        colors: ['black', 'gold', 'navy'],
        sizes: ['S', 'M', 'L', 'XL', 'XXL'],
        materials: ['Premium Silk', 'Gold Thread Embroidery', 'Hand-sewn Details'],
        in_stock: true,
        featured: true,
        is_rental: true,
        images: [
            '/images/caftans/takchitas-black-main.jpg',
            '/images/caftans/takchitas-black-detail.jpg',
            '/images/caftans/takchitas-black-back.jpg'
        ],
        care_instructions: [
            'Dry clean only',
            'Store on padded hangers',
            'Avoid direct sunlight',
            'Handle embroidery with care'
        ],
        measurements: {
            length: '60 inches',
            bust: 'Adjustable fit',
            sleeve_length: '24 inches',
            weight: '1.2 kg'
        }
    };

    const calculateRentalTotal = () => {
        const rentalCost = product.rental_price * rentalDays;
        const insurance = product.security_deposit;
        return {
            rentalCost,
            insurance,
            total: rentalCost + insurance
        };
    };

    const rentalCalculation = calculateRentalTotal();

    return (
        <MainLayout auth={auth} title={`${product.name} - Maison Ensemble`}>
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
                    <Link href={route('home')} className="hover:text-amber-600 transition-colors duration-300">Home</Link>
                    <span>›</span>
                    <Link href={route('collection')} className="hover:text-amber-600 transition-colors duration-300">Collection</Link>
                    <span>›</span>
                    <span className="text-gray-900 font-medium">{product.name}</span>
                </div>

                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Product Images */}
                    <div className="space-y-6">
                        {/* Main Image */}
                        <div className="relative w-full h-96 lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black">
                            {/* Elegant fabric texture background */}
                            <div className="absolute inset-0 opacity-10">
                                <svg viewBox="0 0 400 600" className="w-full h-full">
                                    <defs>
                                        <pattern id="luxury-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                            <path d="M0,20 Q10,10 20,20 T40,20" stroke="#f59e0b" strokeWidth="1" fill="none" opacity="0.3"/>
                                            <path d="M0,30 Q10,25 20,30 T40,30" stroke="#f59e0b" strokeWidth="0.5" fill="none" opacity="0.2"/>
                                            <circle cx="20" cy="10" r="1" fill="#f59e0b" opacity="0.2"/>
                                        </pattern>
                                    </defs>
                                    <rect width="400" height="600" fill="url(#luxury-pattern)"/>
                                </svg>
                            </div>
                            
                            {/* Large elegant caftan display */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="relative">
                                    <div className="w-48 h-80 relative">
                                        {/* Main caftan body */}
                                        <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-36 h-64 bg-gradient-to-b from-gray-900 via-black to-gray-800 rounded-t-3xl rounded-b-full shadow-2xl border border-amber-600/20">
                                            {/* Intricate gold embroidery pattern */}
                                            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-24 h-2 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-80 rounded"></div>
                                            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-gradient-to-r from-transparent via-yellow-300 to-transparent opacity-70"></div>
                                            <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-22 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-70"></div>
                                            
                                            {/* Geometric patterns */}
                                            <div className="absolute top-20 left-4 right-4">
                                                <div className="grid grid-cols-3 gap-2">
                                                    {[...Array(6)].map((_, i) => (
                                                        <div key={i} className="w-2 h-2 bg-yellow-400 opacity-60 rounded-full"></div>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            {/* Central medallion */}
                                            <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-8 h-8 border-2 border-yellow-400 rounded-full opacity-70">
                                                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-yellow-400 rounded-full opacity-80"></div>
                                            </div>
                                            
                                            {/* Side patterns */}
                                            <div className="absolute top-24 left-1 w-1 h-20 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400 opacity-60 rounded"></div>
                                            <div className="absolute top-24 right-1 w-1 h-20 bg-gradient-to-b from-yellow-400 via-amber-500 to-yellow-400 opacity-60 rounded"></div>
                                        </div>
                                        
                                        {/* Elegant sleeves */}
                                        <div className="absolute top-12 left-2 w-12 h-20 bg-gradient-to-b from-gray-900 to-black rounded-l-full opacity-90 transform -rotate-12 border border-amber-600/20"></div>
                                        <div className="absolute top-12 right-2 w-12 h-20 bg-gradient-to-b from-gray-900 to-black rounded-r-full opacity-90 transform rotate-12 border border-amber-600/20"></div>
                                        
                                        {/* Neckline with detail */}
                                        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-8 h-6 bg-gradient-to-b from-amber-500 to-amber-600 rounded-b-lg opacity-80 border border-yellow-400/30"></div>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Quality indicators */}
                            <div className="absolute top-6 left-6">
                                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
                                    <span className="text-white text-lg">👑</span>
                                </div>
                            </div>
                            
                            <div className="absolute top-6 right-6">
                                <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                                    <span className="text-sm font-bold text-gray-800">Royal Collection</span>
                                </div>
                            </div>
                        </div>

                        {/* Thumbnail Gallery */}
                        <div className="grid grid-cols-3 gap-4">
                            {[0, 1, 2].map((index) => (
                                <div key={index} className="relative h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <span className="text-2xl opacity-50">
                                            {index === 0 ? '🎨' : index === 1 ? '✨' : '👗'}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-8">
                        {/* Header */}
                        <div>
                            <div className="flex items-center space-x-3 mb-4">
                                {product.featured && (
                                    <span className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                        ✨ Featured
                                    </span>
                                )}
                                <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium">
                                    {product.category.charAt(0).toUpperCase() + product.category.slice(1)} Collection
                                </span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 font-serif mb-4">
                                {product.name}
                            </h1>
                            <p className="text-2xl font-bold text-amber-600 mb-2">
                                {purchaseType === 'buy' ? (
                                    `$${product.sale_price}`
                                ) : (
                                    <>
                                        <span className="text-lg">${product.rental_price}/day</span>
                                        <div className="text-3xl font-extrabold text-indigo-700 mt-2">
                                            Total: ${rentalCalculation.rentalCost}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            ({rentalDays} {rentalDays === 1 ? 'day' : 'days'} × ${product.rental_price})
                                        </div>
                                    </>
                                )}
                                {product.in_stock && (
                                    <span className="ml-3 text-lg text-green-600 font-medium">In Stock</span>
                                )}
                            </p>
                            {purchaseType === 'rent' && (
                                <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-lg p-4 mb-4">
                                    <div className="text-center mb-3">
                                        <div className="text-3xl font-extrabold text-indigo-700">
                                            Rental Total: ${rentalCalculation.rentalCost}
                                        </div>
                                        <div className="text-sm text-indigo-600 font-medium">
                                            for {rentalDays} {rentalDays === 1 ? 'day' : 'days'}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="bg-white rounded-lg p-3 border border-indigo-200">
                                            <div className="font-semibold text-indigo-900">Daily Rate</div>
                                            <div className="text-lg font-bold text-indigo-700">${product.rental_price}</div>
                                        </div>
                                        <div className="bg-white rounded-lg p-3 border border-indigo-200">
                                            <div className="font-semibold text-indigo-900">Security Deposit</div>
                                            <div className="text-lg font-bold text-indigo-700">${rentalCalculation.insurance}</div>
                                            <div className="text-xs text-indigo-600">refundable</div>
                                        </div>
                                    </div>
                                    <div className="border-t border-indigo-300 pt-3 mt-3 text-center">
                                        <div className="text-lg font-bold text-indigo-900">
                                            Total to Pay: ${rentalCalculation.total}
                                        </div>
                                        <div className="text-xs text-indigo-600">
                                            (${rentalCalculation.rentalCost} rental + ${rentalCalculation.insurance} deposit)
                                        </div>
                                    </div>
                                </div>
                            )}
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Quick Buy Option */}
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-green-900 mb-2">💎 Own This Masterpiece</h3>
                                    <p className="text-green-700 text-sm">Make it yours forever with free worldwide shipping</p>
                                    <div className="text-2xl font-bold text-green-800 mt-2">${product.sale_price}</div>
                                </div>
                                <button 
                                    onClick={() => {
                                        setPurchaseType('buy');
                                        // Auto-select first available options for quick buy
                                        if (!selectedColor && product.colors.length > 0) {
                                            setSelectedColor(product.colors[0]);
                                        }
                                        if (!selectedSize && product.sizes.length > 0) {
                                            setSelectedSize(product.sizes[0]);
                                        }
                                    }}
                                    className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-3 rounded-full font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                                >
                                    🛒 Quick Buy
                                </button>
                            </div>
                        </div>

                        {/* Purchase Type Selection */}
                        {product.is_rental && (
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">Choose Option</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setPurchaseType('buy')}
                                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                                            purchaseType === 'buy'
                                                ? 'border-amber-500 bg-amber-50 text-amber-900'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-amber-300'
                                        }`}
                                    >
                                        <div className="text-center">
                                            <div className="text-2xl mb-2">🛒</div>
                                            <div className="font-bold text-lg">Buy</div>
                                            <div className="text-sm opacity-75">${product.sale_price}</div>
                                            <div className="text-xs mt-1">Own it forever</div>
                                        </div>
                                    </button>
                                    <button
                                        onClick={() => setPurchaseType('rent')}
                                        className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                                            purchaseType === 'rent'
                                                ? 'border-indigo-500 bg-indigo-50 text-indigo-900'
                                                : 'border-gray-300 bg-white text-gray-700 hover:border-indigo-300'
                                        }`}
                                    >
                                        <div className="text-center">
                                            <div className="text-2xl mb-2">📅</div>
                                            <div className="font-bold text-lg">Rent</div>
                                            <div className="text-sm opacity-75">${product.rental_price}/day</div>
                                            <div className="text-xs mt-1">Perfect for events</div>
                                        </div>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Rental Duration Selection */}
                        {purchaseType === 'rent' && (
                            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">Rental Duration</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            How many days do you need it?
                                        </label>
                                        <div className="flex items-center space-x-4">
                                            <button
                                                onClick={() => setRentalDays(Math.max(1, rentalDays - 1))}
                                                className="w-10 h-10 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                min="1"
                                                max="30"
                                                value={rentalDays}
                                                onChange={(e) => setRentalDays(Math.max(1, parseInt(e.target.value) || 1))}
                                                className="w-20 text-center py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                                            />
                                            <button
                                                onClick={() => setRentalDays(Math.min(30, rentalDays + 1))}
                                                className="w-10 h-10 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                                            >
                                                +
                                            </button>
                                            <span className="text-gray-600">
                                                {rentalDays === 1 ? 'day' : 'days'}
                                            </span>
                                        </div>
                                    </div>
                                    
                                    {/* Quick Duration Buttons */}
                                    <div className="flex flex-wrap gap-2">
                                        {[3, 5, 7, 14].map((days) => (
                                            <button
                                                key={days}
                                                onClick={() => setRentalDays(days)}
                                                className={`px-3 py-1 rounded-full text-sm transition-colors ${
                                                    rentalDays === days
                                                        ? 'bg-indigo-600 text-white'
                                                        : 'bg-white text-indigo-600 border border-indigo-300 hover:bg-indigo-50'
                                                }`}
                                            >
                                                {days} days
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">Premium Materials</h3>
                            <div className="grid grid-cols-1 gap-3">
                                {product.materials.map((material, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                                        <span className="text-gray-700 font-medium">{material}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Materials */}
                        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4 font-serif">Premium Materials</h3>
                            <div className="grid grid-cols-1 gap-3">
                                {product.materials.map((material, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                                        <span className="text-gray-700 font-medium">{material}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Colors & Sizes */}
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Available Colors</h3>
                                <div className="flex space-x-3">
                                    {product.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedColor(color)}
                                            className={`w-8 h-8 rounded-full border-2 cursor-pointer transition-all duration-300 shadow-md hover:shadow-lg hover:scale-110 ${
                                                selectedColor === color 
                                                    ? 'border-amber-500 ring-2 ring-amber-200' 
                                                    : 'border-gray-300 hover:border-amber-300'
                                            }`}
                                            style={{
                                                backgroundColor: 
                                                    color === 'black' ? '#000000' :
                                                    color === 'gold' ? '#f59e0b' :
                                                    color === 'navy' ? '#1e3a8a' : '#d1d5db'
                                            }}
                                            title={color.replace('-', ' ').toUpperCase()}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-3">Available Sizes</h3>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-3 py-2 border rounded-lg transition-colors duration-300 font-medium ${
                                                selectedSize === size
                                                    ? 'border-amber-500 bg-amber-50 text-amber-900'
                                                    : 'border-gray-300 hover:border-amber-500 hover:bg-amber-50'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Purchase Options */}
                        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
                            <div className="flex flex-col space-y-4">
                                {purchaseType === 'buy' ? (
                                    <>
                                        <button 
                                            disabled={!selectedColor || !selectedSize}
                                            className={`w-full px-8 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 ${
                                                selectedColor && selectedSize
                                                    ? 'bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 text-white hover:shadow-xl hover:scale-105'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            }`}
                                        >
                                            {selectedColor && selectedSize 
                                                ? `Add to Cart - $${product.sale_price}` 
                                                : 'Select color and size'
                                            }
                                        </button>
                                        <button className="w-full px-8 py-4 border-2 border-amber-600 text-amber-600 rounded-xl font-semibold text-lg hover:bg-amber-50 transition-all duration-300">
                                            Request Custom Fitting
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-4">
                                            <h4 className="font-bold text-indigo-900 mb-2">Rental Summary</h4>
                                            <div className="space-y-1 text-sm text-indigo-800">
                                                <div className="flex justify-between">
                                                    <span>Rental ({rentalDays} days):</span>
                                                    <span>${rentalCalculation.rentalCost}</span>
                                                </div>
                                                <div className="flex justify-between">
                                                    <span>Security Deposit:</span>
                                                    <span>${rentalCalculation.insurance}</span>
                                                </div>
                                                <div className="border-t border-indigo-300 pt-1 mt-2 flex justify-between font-bold">
                                                    <span>Total:</span>
                                                    <span>${rentalCalculation.total}</span>
                                                </div>
                                            </div>
                                            <p className="text-xs text-indigo-600 mt-2">
                                                * Security deposit will be refunded after return inspection
                                            </p>
                                        </div>
                                        <button 
                                            disabled={!selectedColor || !selectedSize || rentalDays < 1}
                                            className={`w-full px-8 py-4 rounded-xl font-semibold text-lg shadow-lg transition-all duration-300 ${
                                                selectedColor && selectedSize && rentalDays >= 1
                                                    ? 'bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 text-white hover:shadow-xl hover:scale-105'
                                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                            }`}
                                        >
                                            {selectedColor && selectedSize && rentalDays >= 1
                                                ? `Book Rental - $${rentalCalculation.total}` 
                                                : 'Select options to continue'
                                            }
                                        </button>
                                        <div className="text-xs text-gray-600 space-y-1">
                                            <p>📅 <strong>Rental Period:</strong> {rentalDays} {rentalDays === 1 ? 'day' : 'days'}</p>
                                            <p>💎 <strong>Security Deposit:</strong> ${product.security_deposit} (refundable)</p>
                                            <p>🚚 <strong>Delivery:</strong> Free delivery and pickup included</p>
                                            <p>✨ <strong>Cleaning:</strong> Professional cleaning included</p>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Care Instructions */}
                        <div className="bg-gray-50 rounded-2xl p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Care Instructions</h3>
                            <div className="space-y-2">
                                {product.care_instructions.map((instruction, index) => (
                                    <div key={index} className="flex items-center space-x-3">
                                        <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                                        <span className="text-gray-700">{instruction}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back to Collection */}
                <div className="mt-16 text-center">
                    <Link
                        href={route('collection')}
                        className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                    >
                        ← Back to Collection
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
