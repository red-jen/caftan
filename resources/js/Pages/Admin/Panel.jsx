import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function AdminPanel({ auth, stats }) {
    // const { flash } = usePage().props;

    const quickStats = {
        total_products: stats?.total_products || 0,
        active_products: stats?.active_products || 0,
        featured_products: stats?.featured_products || 0,
        draft_products: stats?.draft_products || 0,
    };

    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 font-serif">
                            Maison Ensemble <span className="text-amber-600">Admin Panel</span>
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Manage your Moroccan Caftan Collection
                        </p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            href={route('admin.products.create')}
                            className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all duration-300 shadow-lg"
                        >
                            Add New Caftan
                        </Link>
                        <Link
                            href={route('home')}
                            className="text-gray-600 hover:text-amber-600 px-4 py-3 font-medium transition-colors"
                        >
                            View Store
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title="Admin Panel - Maison Ensemble" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                  

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-lg"></div>
                                </div>
                                <span className="text-sm text-blue-600 font-medium">Total</span>
                            </div>
                            <div className="text-3xl font-bold text-blue-700 mb-1">{quickStats.total_products}</div>
                            <div className="text-sm text-blue-600">All Products</div>
                        </div>

                        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border border-green-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-lg"></div>
                                </div>
                                <span className="text-sm text-green-600 font-medium">Active</span>
                            </div>
                            <div className="text-3xl font-bold text-green-700 mb-1">{quickStats.active_products}</div>
                            <div className="text-sm text-green-600">Published</div>
                        </div>

                        <div className="bg-gradient-to-br from-amber-50 to-orange-100 rounded-2xl p-6 border border-amber-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-lg"></div>
                                </div>
                                <span className="text-sm text-amber-600 font-medium">Featured</span>
                            </div>
                            <div className="text-3xl font-bold text-amber-700 mb-1">{quickStats.featured_products}</div>
                            <div className="text-sm text-amber-600">Highlighted</div>
                        </div>

                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                            <div className="flex items-center justify-between mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-gray-500 to-gray-600 rounded-full flex items-center justify-center">
                                    <div className="w-6 h-6 bg-white rounded-lg"></div>
                                </div>
                                <span className="text-sm text-gray-600 font-medium">Drafts</span>
                            </div>
                            <div className="text-3xl font-bold text-gray-700 mb-1">{quickStats.draft_products}</div>
                            <div className="text-sm text-gray-600">In Progress</div>
                        </div>
                    </div>

                    {/* Quick Actions Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <Link
                            href={route('admin.products.create')}
                            className="group bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 border border-amber-200 hover:border-amber-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Add New Caftan</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Create a new caftan product with images, pricing, and detailed specifications for your collection.
                            </p>
                        </Link>

                        <Link
                            href={route('admin.products.index')}
                            className="group bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Manage Products</h3>
                            <p className="text-gray-600 leading-relaxed">
                                View, edit, and organize all your caftan products. Update pricing, images, and availability.
                            </p>
                        </Link>

                        <Link
                            href={route('admin.users')}
                            className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-200 hover:border-purple-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Manage Users</h3>
                            <p className="text-gray-600 leading-relaxed">
                                View and manage customer accounts, admin roles, and user permissions for your store.
                            </p>
                        </Link>

                        <Link
                            href={route('admin.orders.index')}
                            className="group bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200 hover:border-green-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                            <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Orders Management</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Track and manage customer orders, update status, and view order details for your caftan store.
                            </p>
                        </Link>

                        <div className="group bg-gradient-to-br from-rose-50 to-pink-50 rounded-2xl p-8 border border-rose-200 hover:border-rose-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer">
                            <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Rental Management</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Manage caftan rentals, booking calendar, security deposits, and return tracking.
                            </p>
                        </div>

                        <div className="group bg-gradient-to-br from-teal-50 to-cyan-50 rounded-2xl p-8 border border-teal-200 hover:border-teal-300 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl cursor-pointer">
                            <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-8 h-8 bg-white rounded-lg"></div>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Analytics & Reports</h3>
                            <p className="text-gray-600 leading-relaxed">
                                View detailed analytics on sales, popular products, customer behavior, and business insights.
                            </p>
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-gray-900 font-serif">Getting Started</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Setup</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                                        </div>
                                        <span className="text-gray-700">Admin account created</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                                        </div>
                                        <span className="text-gray-700">Add your first caftan product</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                                        </div>
                                        <span className="text-gray-500">Configure payment settings</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                                            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                                        </div>
                                        <span className="text-gray-500">Set up shipping options</span>
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Next Steps</h3>
                                <div className="space-y-4">
                                    <Link
                                        href={route('admin.products.create')}
                                        className="block p-4 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg border border-amber-200 hover:border-amber-300 transition-colors"
                                    >
                                        <div className="font-semibold text-gray-900">Create Your First Caftan</div>
                                        <div className="text-sm text-gray-600 mt-1">Add images, pricing, and details for your first product</div>
                                    </Link>
                                    
                                    <div className="block p-4 bg-gray-50 rounded-lg border border-gray-200">
                                        <div className="font-semibold text-gray-700">Customize Store Settings</div>
                                        <div className="text-sm text-gray-500 mt-1">Configure your store information and preferences</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
