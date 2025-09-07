import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function UserOrders({ orders }) {
    const getStatusColor = (status) => {
        const colors = {
            'pending': 'bg-yellow-100 text-yellow-800',
            'confirmed': 'bg-blue-100 text-blue-800', 
            'processing': 'bg-purple-100 text-purple-800',
            'shipped': 'bg-indigo-100 text-indigo-800',
            'delivered': 'bg-green-100 text-green-800',
            'cancelled': 'bg-red-100 text-red-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const formatPrice = (price) => {
        return `$${parseFloat(price).toFixed(2)}`;
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800">
                    My Orders
                </h2>
            }
        >
            <Head title="My Orders" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6 text-gray-900">
                            {orders.length === 0 ? (
                                <div className="text-center py-12">
                                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                                    </svg>
                                    <h3 className="mt-4 text-lg font-medium text-gray-900">No orders yet</h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        Start shopping to see your orders here.
                                    </p>
                                    <div className="mt-6">
                                        <Link
                                            href={route('collection')}
                                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700"
                                        >
                                            Browse Collection
                                        </Link>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    <h1 className="text-2xl font-bold text-gray-900">Your Orders</h1>
                                    
                                    <div className="grid gap-6">
                                        {orders.map((order) => (
                                            <div key={order.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                                                {/* Order Header */}
                                                <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
                                                    <div>
                                                        <h3 className="text-lg font-semibold text-gray-900">
                                                            Order #{order.order_number}
                                                        </h3>
                                                        <p className="text-sm text-gray-500">
                                                            Placed on {formatDate(order.created_at)}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center space-x-4">
                                                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                        </span>
                                                        <Link
                                                            href={route('orders.show', order.id)}
                                                            className="text-amber-600 hover:text-amber-700 font-medium text-sm"
                                                        >
                                                            View Details
                                                        </Link>
                                                    </div>
                                                </div>

                                                {/* Order Items */}
                                                <div className="space-y-3">
                                                    {order.order_items.map((item) => (
                                                        <div key={item.id} className="flex items-center space-x-4">
                                                            <img
                                                                src={item.product_image || '/images/caftan-silhouette.svg'}
                                                                alt={item.product_name}
                                                                className="h-16 w-16 object-cover rounded-md"
                                                            />
                                                            <div className="flex-1 min-w-0">
                                                                <h4 className="text-sm font-medium text-gray-900 truncate">
                                                                    {item.product_name}
                                                                </h4>
                                                                <p className="text-sm text-gray-500">
                                                                    Quantity: {item.quantity}
                                                                </p>
                                                                {item.product_options?.is_rental && (
                                                                    <p className="text-xs text-amber-600 font-medium">
                                                                        Rental Item
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <div className="text-sm font-medium text-gray-900">
                                                                {formatPrice(item.price)}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                {/* Order Summary */}
                                                <div className="mt-4 pt-4 border-t border-gray-200">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm text-gray-500">
                                                            {order.order_items.length} item{order.order_items.length !== 1 ? 's' : ''}
                                                        </span>
                                                        <span className="text-lg font-semibold text-gray-900">
                                                            Total: {formatPrice(order.total_amount)}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Customer Info Summary */}
                                                <div className="mt-4 pt-4 border-t border-gray-200">
                                                    <div className="text-sm text-gray-500">
                                                        <span className="font-medium">Delivery to:</span> {order.customer_info?.city}, {order.customer_info?.address}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
