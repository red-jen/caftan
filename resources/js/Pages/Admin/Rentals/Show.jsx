import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ rental }) {
    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            confirmed: 'bg-blue-100 text-blue-800',
            active: 'bg-green-100 text-green-800',
            returned: 'bg-indigo-100 text-indigo-800',
            overdue: 'bg-red-100 text-red-800',
            cancelled: 'bg-gray-100 text-gray-800',
            completed: 'bg-emerald-100 text-emerald-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusLabel = (status) => {
        const labels = {
            pending: 'Pending Confirmation',
            confirmed: 'Confirmed',
            active: 'Currently Rented',
            returned: 'Returned',
            overdue: 'Overdue',
            cancelled: 'Cancelled',
            completed: 'Completed',
        };
        return labels[status] || 'Unknown';
    };

    const handleStatusUpdate = (newStatus) => {
        if (confirm(`Are you sure you want to change the status to ${getStatusLabel(newStatus)}?`)) {
            router.patch(route('admin.rentals.update-status', rental.id), {
                status: newStatus
            });
        }
    };

    const getAvailableStatusTransitions = (currentStatus) => {
        const transitions = {
            pending: ['confirmed', 'cancelled'],
            confirmed: ['active', 'cancelled'],
            active: ['returned', 'overdue'],
            returned: ['completed'],
            overdue: ['returned', 'completed'],
            cancelled: [],
            completed: [],
        };
        return transitions[currentStatus] || [];
    };

    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Rental Details</h2>
                        <p className="text-gray-600">Rental Code: {rental.rental_code}</p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            href={route('admin.rentals.edit', rental.id)}
                            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            Edit Rental
                        </Link>
                        <Link
                            href={route('admin.rentals.index')}
                            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                        >
                            Back to Rentals
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`Rental ${rental.rental_code} - Maison Ensemble Admin`} />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Main Rental Info */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* Status and Actions */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Status</h3>
                                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getStatusColor(rental.status)}`}>
                                            {getStatusLabel(rental.status)}
                                        </span>
                                    </div>
                                    {getAvailableStatusTransitions(rental.status).length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {getAvailableStatusTransitions(rental.status).map((status) => (
                                                <button
                                                    key={status}
                                                    onClick={() => handleStatusUpdate(status)}
                                                    className="bg-amber-600 text-white px-3 py-1 rounded text-sm hover:bg-amber-700 transition-colors"
                                                >
                                                    Mark as {getStatusLabel(status)}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                
                                {rental.status === 'overdue' && (
                                    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                                        <p className="text-red-800 text-sm">
                                            <strong>Overdue:</strong> This rental was due on {new Date(rental.end_date).toLocaleDateString()} 
                                            and is {Math.ceil((new Date() - new Date(rental.end_date)) / (1000 * 60 * 60 * 24))} days overdue.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Rental Details */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Rental Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Start Date</label>
                                        <p className="mt-1 text-sm text-gray-900">{new Date(rental.start_date).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">End Date</label>
                                        <p className="mt-1 text-sm text-gray-900">{new Date(rental.end_date).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Rental Duration</label>
                                        <p className="mt-1 text-sm text-gray-900">{rental.rental_days} days</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Daily Rate</label>
                                        <p className="mt-1 text-sm text-gray-900">${rental.daily_rate}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Deposit Amount</label>
                                        <p className="mt-1 text-sm text-gray-900">${rental.deposit_amount || '0.00'}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Total Amount</label>
                                        <p className="mt-1 text-lg font-semibold text-gray-900">${rental.total_amount}</p>
                                    </div>
                                </div>
                                
                                {rental.notes && (
                                    <div className="mt-4">
                                        <label className="block text-sm font-medium text-gray-700">Notes</label>
                                        <p className="mt-1 text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{rental.notes}</p>
                                    </div>
                                )}
                            </div>

                            {/* Product Information */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Information</h3>
                                <div className="flex items-start space-x-4">
                                    {rental.product.images && rental.product.images.length > 0 && (
                                        <img
                                            src={rental.product.images[0]}
                                            alt={rental.product.name}
                                            className="w-24 h-24 object-cover rounded-lg"
                                        />
                                    )}
                                    <div className="flex-1">
                                        <h4 className="text-lg font-medium text-gray-900">{rental.product.name}</h4>
                                        <p className="text-gray-600 mt-1">{rental.product.description}</p>
                                        <div className="mt-2 flex items-center space-x-4">
                                            <span className="text-sm text-gray-500">SKU: {rental.product.sku}</span>
                                            <span className="text-sm text-gray-500">Category: {rental.product.category}</span>
                                            <span className="text-sm text-gray-500">Size: {rental.product.size}</span>
                                        </div>
                                        <p className="text-lg font-semibold text-amber-600 mt-2">${rental.product.price}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Customer Information Sidebar */}
                        <div className="space-y-6">
                            {/* Customer Details */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Information</h3>
                                <div className="space-y-3">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                        <p className="mt-1 text-sm text-gray-900">{rental.customer_name}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Email</label>
                                        <p className="mt-1 text-sm text-gray-900">{rental.customer_email}</p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone</label>
                                        <p className="mt-1 text-sm text-gray-900">{rental.customer_phone || 'Not provided'}</p>
                                    </div>
                                    {rental.customer_address && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700">Address</label>
                                            <p className="mt-1 text-sm text-gray-900 whitespace-pre-line">{rental.customer_address}</p>
                                        </div>
                                    )}
                                </div>
                                
                                {rental.user && (
                                    <div className="mt-4 pt-4 border-t border-gray-200">
                                        <p className="text-sm text-gray-600">
                                            <Link 
                                                href={route('admin.users.show', rental.user.id)}
                                                className="text-amber-600 hover:text-amber-800"
                                            >
                                                View registered user profile
                                            </Link>
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Timeline */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Timeline</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-900">Rental Created</p>
                                            <p className="text-xs text-gray-500">{new Date(rental.created_at).toLocaleString()}</p>
                                        </div>
                                    </div>
                                    {rental.confirmed_at && (
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Confirmed</p>
                                                <p className="text-xs text-gray-500">{new Date(rental.confirmed_at).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    )}
                                    {rental.started_at && (
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Rental Started</p>
                                                <p className="text-xs text-gray-500">{new Date(rental.started_at).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    )}
                                    {rental.returned_at && (
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-indigo-400 rounded-full"></div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Returned</p>
                                                <p className="text-xs text-gray-500">{new Date(rental.returned_at).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    )}
                                    {rental.completed_at && (
                                        <div className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">Completed</p>
                                                <p className="text-xs text-gray-500">{new Date(rental.completed_at).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}