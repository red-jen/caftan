import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Index({ products, stats }) {
    const { flash } = usePage().props;
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const handleDelete = (product) => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('admin.products.destroy', product.id));
        }
    };

    const toggleFeatured = (product) => {
        router.patch(route('admin.products.toggle-featured', product.id));
    };

    const updateStatus = (product, status) => {
        router.patch(route('admin.products.update-status', product.id), { status });
    };

    const getStatusBadge = (status) => {
        const classes = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-gray-100 text-gray-800',
            draft: 'bg-yellow-100 text-yellow-800'
        };
        return `px-2 py-1 text-xs font-medium rounded-full ${classes[status]}`;
    };

    const filteredProducts = products.data.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             product.sku.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || product.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">Product Management</h2>
                    <Link
                        href={route('admin.products.create')}
                        className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-lg font-medium transition-colors duration-200 shadow-md"
                    >
                        Add New Product
                    </Link>
                </div>
            }
        >
            <Head title="Products - Admin Dashboard" />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                  

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-blue-500">
                            <div className="flex items-center">
                                <div className="text-3xl font-bold text-blue-600">{stats.total_products}</div>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">Total Products</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-green-500">
                            <div className="flex items-center">
                                <div className="text-3xl font-bold text-green-600">{stats.active_products}</div>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">Active Products</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-amber-500">
                            <div className="flex items-center">
                                <div className="text-3xl font-bold text-amber-600">{stats.featured_products}</div>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">Featured Products</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 border-l-4 border-gray-500">
                            <div className="flex items-center">
                                <div className="text-3xl font-bold text-gray-600">{stats.draft_products}</div>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">Draft Products</div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                            <div className="flex-1 max-w-sm">
                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                />
                            </div>
                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                            >
                                <option value="all">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="draft">Draft</option>
                            </select>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Product
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Price
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Stock
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Featured
                                        </th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {filteredProducts.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="flex items-center">
                                                    <div className="h-16 w-16 flex-shrink-0">
                                                        {product.main_image ? (
                                                            <img
                                                                className="h-16 w-16 object-cover rounded-lg"
                                                                src={`/storage/${product.main_image}`}
                                                                alt={product.name}
                                                            />
                                                        ) : (
                                                            <div className="h-16 w-16 bg-gray-200 rounded-lg flex items-center justify-center">
                                                                <span className="text-gray-400 text-xs">No Image</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className="text-sm font-medium text-gray-900">
                                                            {product.name}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            SKU: {product.sku}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="capitalize text-sm text-gray-900">
                                                    {product.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">
                                                    ${product.price}
                                                    {product.rental_price && (
                                                        <div className="text-xs text-gray-500">
                                                            Rental: ${product.rental_price}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`text-sm ${product.stock_quantity > 10 ? 'text-green-600' : product.stock_quantity > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                                                    {product.stock_quantity}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <select
                                                    value={product.status}
                                                    onChange={(e) => updateStatus(product, e.target.value)}
                                                    className={`${getStatusBadge(product.status)} border-none text-xs font-medium rounded-full cursor-pointer`}
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                    <option value="draft">Draft</option>
                                                </select>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <button
                                                    onClick={() => toggleFeatured(product)}
                                                    className={`p-2 rounded-full transition-colors ${
                                                        product.is_featured
                                                            ? 'text-yellow-500 hover:text-yellow-600 bg-yellow-50'
                                                            : 'text-gray-400 hover:text-yellow-500 hover:bg-yellow-50'
                                                    }`}
                                                    title={product.is_featured ? 'Remove from featured' : 'Add to featured'}
                                                >
                                                    <div className={`w-5 h-5 rounded-full border-2 ${
                                                        product.is_featured ? 'bg-yellow-400 border-yellow-400' : 'border-gray-300'
                                                    }`}></div>
                                                </button>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <div className="flex justify-end space-x-2">
                                                    <Link
                                                        href={route('admin.products.show', product.id)}
                                                        className="text-indigo-600 hover:text-indigo-900 transition-colors"
                                                    >
                                                        View
                                                    </Link>
                                                    <Link
                                                        href={route('admin.products.edit', product.id)}
                                                        className="text-amber-600 hover:text-amber-900 transition-colors"
                                                    >
                                                        Edit
                                                    </Link>
                                                    <button
                                                        onClick={() => handleDelete(product)}
                                                        className="text-red-600 hover:text-red-900 transition-colors"
                                                    >
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {filteredProducts.length === 0 && (
                            <div className="text-center py-12">
                                <div className="mx-auto h-24 w-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                    <div className="h-12 w-12 bg-gray-300 rounded-lg"></div>
                                </div>
                                <h3 className="mt-2 text-sm font-medium text-gray-900">No products found</h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Try adjusting your search or filter criteria.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {products.links && products.links.length > 3 && (
                        <div className="mt-6 flex justify-center">
                            <nav className="flex space-x-2">
                                {products.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                                            link.active
                                                ? 'bg-amber-600 text-white'
                                                : link.url
                                                ? 'text-gray-700 hover:bg-gray-50 border border-gray-300'
                                                : 'text-gray-400 cursor-not-allowed'
                                        }`}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </nav>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
