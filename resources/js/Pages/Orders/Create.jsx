import React, { useState, useEffect } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useCart } from '@/Contexts/CartContext';

export default function CreateOrder({ auth }) {
    // Basic component state
    const [isLoading, setIsLoading] = useState(true);
    const [cartItems, setCartItems] = useState([]);

    // Get the cart context directly
    const cartContext = useCart();
    
    // Initialize Inertia form with proper data structure
    const { data, setData, post, processing, errors } = useForm({
        cart_items: [],
        customer_name: auth?.user?.name || '',
        customer_email: auth?.user?.email || '',
        customer_phone: auth?.user?.phone || '',
        customer_address: auth?.user?.address || '',
        customer_notes: '',
        rental_start_date: '',
        rental_end_date: ''
    });
    
    // Get cart only once on component mount
    useEffect(() => {
        console.log('=== Cart Loading Debug ===');
        
        // Set loading timeout
        const timer = setTimeout(() => setIsLoading(false), 300);
        
        // Method 1: Try CartContext first - use the correct property names
        console.log('CartContext:', cartContext);
        console.log('CartContext items:', cartContext?.items);
        console.log('CartContext cart alias:', cartContext?.cart);
        
        if (cartContext && cartContext.items && Array.isArray(cartContext.items) && cartContext.items.length > 0) {
            console.log('✓ Found cart items in context:', cartContext.items);
            setCartItems([...cartContext.items]);
            
            // Set cart items in form data with all selection details
            const formattedCartItems = cartContext.items.map(item => ({
                product_id: item.id,
                quantity: item.quantity || 1,
                price: parseFloat(item.type === 'rent' ? (item.rental_price || 0) : (item.price || 0)),
                type: item.type || 'buy',
                rental_days: item.rentalDays || null,
                size: item.size || null,
                color: item.color || null,
                rental_price: item.rental_price ? parseFloat(item.rental_price) : null,
                total_price: item.totalPrice ? parseFloat(item.totalPrice) : null
            }));
            setData('cart_items', formattedCartItems);
            console.log('✓ Set form cart items from context:', formattedCartItems);
        } else if (cartContext && cartContext.cart && Array.isArray(cartContext.cart) && cartContext.cart.length > 0) {
            console.log('✓ Found cart via cart alias in context:', cartContext.cart);
            setCartItems([...cartContext.cart]);
            
            // Set cart items in form data with all selection details
            const formattedCartItems = cartContext.cart.map(item => ({
                product_id: item.id,
                quantity: item.quantity || 1,
                price: parseFloat(item.type === 'rent' ? (item.rental_price || 0) : (item.price || 0)),
                type: item.type || 'buy',
                rental_days: item.rentalDays || null,
                size: item.size || null,
                color: item.color || null,
                rental_price: item.rental_price ? parseFloat(item.rental_price) : null,
                total_price: item.totalPrice ? parseFloat(item.totalPrice) : null
            }));
            setData('cart_items', formattedCartItems);
            console.log('✓ Set form cart items from context cart alias:', formattedCartItems);
        } else {
            console.log('✗ No valid cart in context, trying localStorage...');
            
            // Method 2: Try localStorage directly
            try {
                const savedCart = localStorage.getItem('qeftan_cart');
                console.log('localStorage qeftan_cart:', savedCart);
                
                if (savedCart) {
                    const parsedCart = JSON.parse(savedCart);
                    console.log('Parsed cart from localStorage:', parsedCart);
                    
                    // The localStorage stores the full state, so we need to access .items
                    const cartItems = parsedCart.items || parsedCart;
                    
                    if (Array.isArray(cartItems) && cartItems.length > 0) {
                        console.log('✓ Found valid cart in localStorage:', cartItems);
                        setCartItems([...cartItems]);
                        
                        // Set cart items in form data with all selection details
                        const formattedCartItems = cartItems.map(item => ({
                            product_id: item.id,
                            quantity: item.quantity || 1,
                            price: parseFloat(item.type === 'rent' ? (item.rental_price || 0) : (item.price || 0)),
                            type: item.type || 'buy',
                            rental_days: item.rentalDays || null,
                            size: item.size || null,
                            color: item.color || null,
                            rental_price: item.rental_price ? parseFloat(item.rental_price) : null,
                            total_price: item.totalPrice ? parseFloat(item.totalPrice) : null
                        }));
                        setData('cart_items', formattedCartItems);
                        console.log('✓ Set form cart items from localStorage:', formattedCartItems);
                    } else {
                        console.log('✗ No valid items found in localStorage cart');
                    }
                } else {
                    console.log('✗ No cart data in localStorage');
                }
            } catch (error) {
                console.error('Error loading cart from localStorage:', error);
            }
        }
        
        return () => clearTimeout(timer);
    }, [cartContext?.items?.length, cartContext?.cart?.length]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitting order with data:', data);
        
        post(route('orders.store'), {
            onSuccess: () => {
                console.log('Order created successfully');
                // Clear cart after successful order
                if (cartContext?.clearCart) {
                    cartContext.clearCart();
                }
            },
            onError: (errors) => {
                console.error('Order creation failed:', errors);
            }
        });
    };

    // Show loading state
    if (isLoading) {
        return (
            <MainLayout auth={auth}>
                <Head title="Place Order" />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-amber-600 mx-auto mb-4"></div>
                        <p className="text-gray-600">Loading your cart...</p>
                    </div>
                </div>
            </MainLayout>
        );
    }

    // Check authentication
    if (!auth?.user) {
        return (
            <MainLayout auth={auth}>
                <Head title="Place Order" />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center max-w-md">
                        <div className="text-6xl mb-6">🔒</div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Please Sign In</h2>
                        <p className="text-gray-600 mb-8">You need to be signed in to place an order.</p>
                        <div className="space-x-4">
                            <Link href="/login" className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md font-medium transition-colors">
                                Sign In
                            </Link>
                            <Link href="/register" className="border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-3 rounded-md font-medium transition-colors">
                                Create Account
                            </Link>
                        </div>
                    </div>
                </div>
            </MainLayout>
        );
    }

    // Check empty cart
    if (!cartItems || cartItems.length === 0) {
        return (
            <MainLayout auth={auth}>
                <Head title="Place Order" />
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center max-w-md">
                        <div className="text-6xl mb-6">🛒</div>
                        <h2 className="text-2xl font-semibold text-gray-900 mb-4">Your Cart is Empty</h2>
                        <p className="text-gray-600 mb-8">Add some items to your cart before placing an order.</p>
                        <Link href="/" className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-md font-medium transition-colors">
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout auth={auth}>
            <Head title="Place Order" />
            
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        
                        {/* Page Header */}
                        <div className="mb-8">
                            <h1 className="text-3xl font-bold text-gray-900">Complete Your Order</h1>
                            <p className="text-gray-600 mt-2">Review your items and provide delivery information</p>
                        </div>

                        {/* Debug Information */}
                        <div className="mb-6 p-4 bg-yellow-50 rounded border border-yellow-200">
                            <h3 className="font-medium text-yellow-800 mb-2">Cart Debug Information</h3>
                            <div className="text-sm text-yellow-700 space-y-1">
                                <p><strong>Cart Items Count:</strong> {cartItems.length}</p>
                                <p><strong>Form Cart Items:</strong> {data.cart_items.length}</p>
                                <p><strong>Context Available:</strong> {cartContext ? 'Yes' : 'No'}</p>
                                <p><strong>Context Items:</strong> {cartContext?.items?.length || 0}</p>
                                <p><strong>Context Cart Alias:</strong> {cartContext?.cart?.length || 0}</p>
                            </div>
                            
                            {/* Product Selection Debug */}
                            {cartItems.length > 0 && (
                                <div className="mt-3 p-2 bg-white rounded border">
                                    <strong>Product Selection Details:</strong>
                                    {cartItems.map((item, index) => (
                                        <div key={index} className="mt-2 p-2 border rounded text-xs">
                                            <p><strong>Item {index + 1}:</strong> {item?.name || 'No name'}</p>
                                            <p><strong>Type:</strong> {item?.type || 'Not specified'}</p>
                                            <p><strong>Color:</strong> {item?.color || 'Not specified'}</p>
                                            <p><strong>Size:</strong> {item?.size || 'Not specified'}</p>
                                            <p><strong>Rental Days:</strong> {item?.rentalDays || 'N/A'}</p>
                                            <p><strong>Price:</strong> {item?.price || 'No price'}</p>
                                            <p><strong>Rental Price:</strong> {item?.rental_price || 'No rental price'}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Left Side - Order Form */}
                            <div className="lg:col-span-2 space-y-8">
                                {/* Customer Information */}
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Customer Information</h2>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name *
                                            </label>
                                            <input
                                                type="text"
                                                value={data.customer_name}
                                                onChange={(e) => setData('customer_name', e.target.value)}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                placeholder="Enter your full name"
                                                required
                                            />
                                            {errors.customer_name && <p className="mt-1 text-sm text-red-600">{errors.customer_name}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address *
                                            </label>
                                            <input
                                                type="email"
                                                value={data.customer_email}
                                                onChange={(e) => setData('customer_email', e.target.value)}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                placeholder="Enter your email"
                                                required
                                            />
                                            {errors.customer_email && <p className="mt-1 text-sm text-red-600">{errors.customer_email}</p>}
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Phone Number *
                                            </label>
                                            <input
                                                type="tel"
                                                value={data.customer_phone}
                                                onChange={(e) => setData('customer_phone', e.target.value)}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                placeholder="Enter your phone number"
                                                required
                                            />
                                            {errors.customer_phone && <p className="mt-1 text-sm text-red-600">{errors.customer_phone}</p>}
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Delivery Address *
                                            </label>
                                            <textarea
                                                value={data.customer_address}
                                                onChange={(e) => setData('customer_address', e.target.value)}
                                                rows={3}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                placeholder="Enter your complete delivery address"
                                                required
                                            />
                                            {errors.customer_address && <p className="mt-1 text-sm text-red-600">{errors.customer_address}</p>}
                                        </div>

                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Additional Notes
                                            </label>
                                            <textarea
                                                value={data.customer_notes || ''}
                                                onChange={(e) => setData('customer_notes', e.target.value)}
                                                rows={2}
                                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                placeholder="Any special instructions or notes for your order"
                                            />
                                            {errors.customer_notes && <p className="mt-1 text-sm text-red-600">{errors.customer_notes}</p>}
                                        </div>
                                    </div>
                                </div>

                                {/* Rental Information - Show only if cart has rental items */}
                                {cartItems.some(item => item.type === 'rent') && (
                                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                                        <h2 className="text-xl font-semibold text-gray-900 mb-6">Rental Information</h2>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Rental Start Date
                                                </label>
                                                <input
                                                    type="date"
                                                    value={data.rental_start_date || ''}
                                                    onChange={(e) => setData('rental_start_date', e.target.value)}
                                                    min={new Date().toISOString().split('T')[0]}
                                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                />
                                                {errors.rental_start_date && <p className="mt-1 text-sm text-red-600">{errors.rental_start_date}</p>}
                                            </div>
                                            
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Rental End Date
                                                </label>
                                                <input
                                                    type="date"
                                                    value={data.rental_end_date || ''}
                                                    onChange={(e) => setData('rental_end_date', e.target.value)}
                                                    min={data.rental_start_date || new Date().toISOString().split('T')[0]}
                                                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-amber-500 focus:border-amber-500"
                                                />
                                                {errors.rental_end_date && <p className="mt-1 text-sm text-red-600">{errors.rental_end_date}</p>}
                                            </div>

                                            <div className="md:col-span-2">
                                                <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
                                                    <div className="flex">
                                                        <div className="flex-shrink-0">
                                                            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                                            </svg>
                                                        </div>
                                                        <div className="ml-3">
                                                            <h3 className="text-sm font-medium text-blue-800">
                                                                Rental Information
                                                            </h3>
                                                            <div className="mt-2 text-sm text-blue-700">
                                                                <p>• A security deposit will be calculated based on the rental items</p>
                                                                <p>• Items must be returned in the same condition</p>
                                                                <p>• Late returns may incur additional charges</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Right Side - Order Summary */}
                            <div className="space-y-6">
                                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
                                    <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>

                                    {/* Cart Items Display */}
                                    <div className="space-y-4 mb-6">
                                        {cartItems.map((item, index) => {
                                            // Get the best available image
                                            const getProductImage = (item) => {
                                                if (item?.main_image) {
                                                    return item.main_image.startsWith('http') 
                                                        ? item.main_image 
                                                        : `/storage/${item.main_image}`;
                                                }
                                                if (item?.image) {
                                                    return item.image.startsWith('http') 
                                                        ? item.image 
                                                        : `/storage/${item.image}`;
                                                }
                                                if (item?.images && Array.isArray(item.images) && item.images.length > 0) {
                                                    const firstImage = item.images[0];
                                                    return firstImage.startsWith('http') 
                                                        ? firstImage 
                                                        : `/storage/${firstImage}`;
                                                }
                                                return null;
                                            };

                                            const imageUrl = getProductImage(item);
                                            
                                            return (
                                                <div key={item?.id || item?.cartId || index} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-b-0">
                                                    <div className="h-16 w-16 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                                                        {imageUrl ? (
                                                            <img
                                                                src={imageUrl}
                                                                alt={item?.name || item?.title || 'Product'}
                                                                className="h-16 w-16 object-cover"
                                                                onError={(e) => {
                                                                    console.log('Image failed to load:', imageUrl);
                                                                    e.target.onerror = null;
                                                                    e.target.src = 'https://placehold.co/100x100?text=No+Image';
                                                                }}
                                                            />
                                                        ) : (
                                                            <div className="h-16 w-16 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-xs text-gray-600 font-medium">
                                                                No Image
                                                            </div>
                                                        )}
                                                    </div>
                                                    
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-sm font-medium text-gray-900 line-clamp-2">
                                                            {item?.name || item?.title || 'Unknown Product'}
                                                        </h3>
                                                        
                                                        {/* Product Selection Details */}
                                                        <div className="text-xs text-gray-600 mt-1 space-y-1">
                                                            <div className="flex flex-wrap gap-x-4 gap-y-1">
                                                                <span>Qty: {item?.quantity || 1}</span>
                                                                
                                                                {item?.type && (
                                                                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                                                        item.type === 'rent' 
                                                                            ? 'bg-blue-100 text-blue-800' 
                                                                            : 'bg-green-100 text-green-800'
                                                                    }`}>
                                                                        {item.type === 'rent' ? 'Rental' : 'Purchase'}
                                                                    </span>
                                                                )}
                                                                
                                                                {item?.color && (
                                                                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                                                                        Color: {item.color}
                                                                    </span>
                                                                )}
                                                                
                                                                {item?.size && (
                                                                    <span className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full text-xs">
                                                                        Size: {item.size}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            
                                                            {item?.type === 'rent' && item?.rentalDays && (
                                                                <div className="text-blue-600">
                                                                    Rental: {item.rentalDays} day{item.rentalDays !== 1 ? 's' : ''}
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                    
                                                    <div className="text-right flex-shrink-0">
                                                        <p className="text-sm font-medium text-gray-900">
                                                            ${parseFloat(item?.totalPrice || item?.price || 0).toFixed(2)}
                                                        </p>
                                                        {item?.type === 'rent' && (
                                                            <p className="text-xs text-blue-600">
                                                                ${parseFloat(item?.rental_price || 0).toFixed(2)}/day
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Order Total */}
                                    <div className="border-t border-gray-200 pt-4">
                                        <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
                                            <span>Total:</span>
                                            <span className="text-amber-600">
                                                ${cartItems.reduce((total, item) => {
                                                    const price = parseFloat(item?.totalPrice || item?.price || 0);
                                                    const quantity = parseInt(item?.quantity || 1);
                                                    return total + (price * quantity);
                                                }, 0).toFixed(2)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Cart Items Count */}
                                    <div className="mt-4 text-sm text-gray-600 text-center">
                                        {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
                                    </div>

                                    {/* Submit Button */}
                                    <button
                                        type="submit"
                                        disabled={processing || cartItems.length === 0}
                                        className="w-full mt-6 bg-gradient-to-r from-amber-600 to-orange-600 text-white py-3 px-4 rounded-md font-semibold hover:from-amber-700 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg"
                                    >
                                        {processing ? (
                                            <span className="flex items-center justify-center">
                                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Processing Order...
                                            </span>
                                        ) : (
                                            `Place Order - $${cartItems.reduce((total, item) => {
                                                const price = parseFloat(item?.totalPrice || item?.price || 0);
                                                const quantity = parseInt(item?.quantity || 1);
                                                return total + (price * quantity);
                                            }, 0).toFixed(2)}`
                                        )}
                                    </button>

                                    {/* Security Notice */}
                                    <div className="mt-4 text-center">
                                        <p className="text-xs text-gray-500">
                                            🔒 Your order information is secure and encrypted
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
