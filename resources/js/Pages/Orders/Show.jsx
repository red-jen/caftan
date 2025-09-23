import React from 'react';
import { Head, Link } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';

export default function OrderShow({ auth, order, message, flash }) {
    return (
        <MainLayout auth={auth}>
            <Head title={`Order #${order.id}`} />
            
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Success Message */}
                {(message || flash?.success) && (
                    <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm font-medium">{message || flash?.success}</p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Debug Order Data */}
                {/* <div className="mb-6 p-3 bg-blue-50 rounded border border-blue-200">
                    <h3 className="font-medium text-blue-800 mb-2">Debug Order Information</h3>
                    <div className="text-sm">
                        <p>Order ID: {order.id}</p>
                        <p>Order Number: {order.order_number || 'N/A'}</p>
                        <p>Status: {order.status}</p>
                        <p>Total Amount: ${order.total_amount}</p>
                        <details className="mt-2">
                            <summary className="cursor-pointer text-blue-700 font-medium">View Raw Order Data</summary>
                            <pre className="mt-2 p-2 bg-white rounded overflow-auto text-xs max-h-64 border border-blue-100">
                                {JSON.stringify(order, null, 2)}
                            </pre>
                        </details>
                    </div>
                </div> */}

                {/* Order Header */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                    <div className="flex justify-between items-start">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Order #{order.order_number || order.id}</h1>
                            <p className="text-gray-600 mt-1">
                                Placed on {new Date(order.created_at).toLocaleDateString()}
                            </p>
                        </div>
                        <div className="text-right">
                            <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                order.status === 'confirmed' ? 'bg-blue-100 text-blue-800' :
                                order.status === 'shipped' ? 'bg-purple-100 text-purple-800' :
                                order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Customer Information */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm text-gray-600">Name</p>
                            <p className="font-medium">{order.customer_info?.name || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Email</p>
                            <p className="font-medium">{order.customer_info?.email || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Phone</p>
                            <p className="font-medium">{order.customer_info?.phone || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Address</p>
                            <p className="font-medium">{order.customer_info?.address || 'N/A'}</p>
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h2>
                    <div className="space-y-6">
                        {order.order_items?.map((item, index) => (
                            <div key={index} className="border-b border-gray-100 pb-6 last:border-b-0">
                                <div className="flex items-start space-x-4">
                                    <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                                        {item.product_image ? (
                                            <img
                                                src={item.product_image.startsWith('http') 
                                                    ? item.product_image 
                                                    : `/storage/${item.product_image}`
                                                }
                                                alt={item.product_name}
                                                className="w-20 h-20 object-cover"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = 'https://placehold.co/100x100?text=No+Image';
                                                }}
                                            />
                                        ) : (
                                            <div className="w-20 h-20 bg-gray-300 flex items-center justify-center text-xs text-gray-500">
                                                No Image
                                            </div>
                                        )}
                                    </div>
                                    
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-900 text-lg">{item.product_name}</h3>
                                        
                                        {/* Product Selection Details */}
                                        <div className="mt-2 space-y-2">
                                            <div className="flex flex-wrap gap-2">
                                                {/* Purchase/Rental Type */}
                                                {item.product_options?.type && (
                                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                        item.product_options.type === 'rent' 
                                                            ? 'bg-blue-100 text-blue-800' 
                                                            : 'bg-green-100 text-green-800'
                                                    }`}>
                                                        {item.product_options.type === 'rent' ? 'Rental' : 'Purchase'}
                                                    </span>
                                                )}
                                                
                                                {/* Color */}
                                                {item.product_options?.color && (
                                                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                        Color: {item.product_options.color}
                                                    </span>
                                                )}
                                                
                                                {/* Size */}
                                                {item.product_options?.size && (
                                                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                        Size: {item.product_options.size}
                                                    </span>
                                                )}
                                            </div>
                                            
                                            {/* Rental Information */}
                                            {item.product_options?.type === 'rent' && (
                                                <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                                                    <h4 className="font-medium text-blue-800 text-sm mb-1">Rental Details</h4>
                                                    <div className="text-sm text-blue-700 space-y-1">
                                                        {item.product_options.rental_days && (
                                                            <p>Duration: {item.product_options.rental_days} day{item.product_options.rental_days !== 1 ? 's' : ''}</p>
                                                        )}
                                                        {item.product_options.rental_price && (
                                                            <p>Rental Price: ${parseFloat(item.product_options.rental_price).toFixed(2)}/day</p>
                                                        )}
                                                    </div>
                                                </div>
                                            )}
                                            
                                            {/* Basic Item Info */}
                                            <div className="grid grid-cols-2 gap-4 text-sm">
                                                <div>
                                                    <span className="text-gray-600">Quantity:</span>
                                                    <span className="ml-2 font-medium">{item.quantity}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-600">Unit Price:</span>
                                                    <span className="ml-2 font-medium">${parseFloat(item.price).toFixed(2)}</span>
                                                </div>
                                                {item.product_options?.product_category && (
                                                    <div>
                                                        <span className="text-gray-600">Category:</span>
                                                        <span className="ml-2 font-medium capitalize">{item.product_options.product_category}</span>
                                                    </div>
                                                )}
                                                {item.product_options?.product_sku && (
                                                    <div>
                                                        <span className="text-gray-600">SKU:</span>
                                                        <span className="ml-2 font-medium">{item.product_options.product_sku}</span>
                                                    </div>
                                                )}
                                            </div>
                                            
                                            {/* Selection Timestamp */}
                                            {item.product_options?.selection_details?.selected_at && (
                                                <p className="text-xs text-gray-500">
                                                    Selected on: {new Date(item.product_options.selection_details.selected_at).toLocaleString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    
                                    {/* Price Information */}
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-lg font-semibold text-gray-900">
                                            ${(parseFloat(item.price) * parseInt(item.quantity)).toFixed(2)}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            ${parseFloat(item.price).toFixed(2)} × {item.quantity}
                                        </p>
                                        {item.product_options?.total_price && (
                                            <p className="text-xs text-blue-600">
                                                Total: ${parseFloat(item.product_options.total_price).toFixed(2)}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Order Total */}
                    <div className="border-t border-gray-200 pt-4 mt-4">
                        <div className="flex justify-between text-lg font-semibold">
                            <span>Total Amount:</span>
                            <span className="text-amber-600">${order.total_amount}</span>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4">
                    <Link
                        href="/account/orders"
                        className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
                    >
                        View All Orders
                    </Link>
                    <Link
                        href="/collection"
                        className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
