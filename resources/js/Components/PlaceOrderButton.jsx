import React, { useContext } from 'react';
import { router } from '@inertiajs/react';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/Contexts/CartContext';

export default function PlaceOrderButton({ 
    className = '', 
    size = 'default',
    variant = 'primary',
    children = 'Place Order',
    user = null
}) {
    const { cart } = useCart();
    
    const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2';
    
    const sizeClasses = {
        sm: 'px-3 py-2 text-sm',
        default: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base'
    };
    
    const variantClasses = {
        primary: 'bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-500',
        secondary: 'bg-white text-amber-600 border border-amber-600 hover:bg-amber-50 focus:ring-amber-500',
        outline: 'border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-gray-500'
    };

    const handlePlaceOrder = () => {
        // Check if user is authenticated
        if (!user) {
            // Redirect to login with return URL
            router.visit('/login', {
                data: { intended: '/orders/create' }
            });
            return;
        }

        // Check if cart has items
        if (cart.length === 0) {
            alert('Please add items to your cart before placing an order.');
            return;
        }

        // Navigate to order creation page
        router.visit('/orders/create');
    };

    const buttonClasses = `${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

    return (
        <button
            onClick={handlePlaceOrder}
            className={buttonClasses}
        >
            <ShoppingBag className="h-4 w-4 mr-2" />
            {children}
            {cart.length > 0 && (
                <span className="ml-2 bg-white text-amber-600 text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cart.length}
                </span>
            )}
        </button>
    );
}
