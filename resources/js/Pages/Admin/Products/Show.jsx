import React, { useState } from 'react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Show({ product }) {
    const { flash } = usePage().props;
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this product?')) {
            router.delete(route('admin.products.destroy', product.id));
        }
    };

    const toggleFeatured = () => {
        router.patch(route('admin.products.toggle-featured', product.id));
    };

    const updateStatus = (status) => {
        router.patch(route('admin.products.update-status', product.id), { status });
    };

    const getStatusBadge = (status) => {
        const classes = {
            active: 'bg-green-100 text-green-800',
            inactive: 'bg-gray-100 text-gray-800',
            draft: 'bg-yellow-100 text-yellow-800'
        };
        return `px-3 py-1 text-sm font-medium rounded-full ${classes[status]}`;
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price);
    };

    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{product.name}</h2>
                        <p className="text-sm text-gray-600 mt-1">SKU: {product.sku}</p>
                    </div>
                    <div className="flex space-x-3">
                        <Link
                            href={route('admin.products.edit', product.id)}
                            className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
                        >
                            Edit Product
                        </Link>
                        <Link
                            href={route('admin.products.index')}
                            className="text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            ← Back to Products
                        </Link>
                    </div>
                </div>
            }
        >
            <Head title={`${product.name} - Admin Dashboard`} />

            <div className="py-6">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                   

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Images Section */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                                {product.images && product.images.length > 0 ? (
                                    <div>
                                        {/* Main Image */}
                                        <div className="aspect-w-16 aspect-h-12 bg-gray-100">
                                            <img
                                                src={`/storage/${product.images[currentImageIndex]}`}
                                                alt={product.name}
                                                className="w-full h-96 object-cover"
                                            />
                                        </div>
                                        
                                        {/* Thumbnail Gallery */}
                                        {product.images.length > 1 && (
                                            <div className="p-4">
                                                <div className="flex space-x-2 overflow-x-auto">
                                                    {product.images.map((image, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() => setCurrentImageIndex(index)}
                                                            className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                                                                index === currentImageIndex 
                                                                    ? 'border-amber-500' 
                                                                    : 'border-gray-200 hover:border-gray-300'
                                                            }`}
                                                        >
                                                            <img
                                                                src={`/storage/${image}`}
                                                                alt={`${product.name} ${index + 1}`}
                                                                className="w-full h-full object-cover"
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="h-96 bg-gray-100 flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="mx-auto h-24 w-24 bg-gray-200 rounded-lg flex items-center justify-center mb-4">
                                                <div className="h-12 w-12 bg-gray-300 rounded"></div>
                                            </div>
                                            <p className="mt-2 text-sm text-gray-500">No images uploaded</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Product Details Sidebar */}
                        <div className="space-y-6">
                            {/* Quick Actions */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Status:</span>
                                        <select
                                            value={product.status}
                                            onChange={(e) => updateStatus(e.target.value)}
                                            className={`${getStatusBadge(product.status)} border-none cursor-pointer`}
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                            <option value="draft">Draft</option>
                                        </select>
                                    </div>
                                    
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">Featured:</span>
                                        <button
                                            onClick={toggleFeatured}
                                            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                                                product.is_featured
                                                    ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-yellow-100 hover:text-yellow-700'
                                            }`}
                                            title={product.is_featured ? 'Remove from featured' : 'Add to featured'}
                                        >
                                            {product.is_featured ? 'Featured' : 'Not Featured'}
                                        </button>
                                    </div>
                                    
                                    <button
                                        onClick={handleDelete}
                                        className="w-full mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors"
                                    >
                                        Delete Product
                                    </button>
                                </div>
                            </div>

                            {/* Pricing Information */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Pricing</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Sale Price:</span>
                                        <span className="text-lg font-semibold text-gray-900">
                                            {formatPrice(product.price)}
                                        </span>
                                    </div>
                                    
                                    {product.is_rental && (
                                        <>
                                            <div className="flex justify-between">
                                                <span className="text-sm text-gray-600">Rental Price/day:</span>
                                                <span className="text-md font-medium text-amber-600">
                                                    {formatPrice(product.rental_price)}
                                                </span>
                                            </div>
                                            
                                            {product.security_deposit && (
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Security Deposit:</span>
                                                    <span className="text-sm text-gray-900">
                                                        {formatPrice(product.security_deposit)}
                                                    </span>
                                                </div>
                                            )}
                                            
                                            {product.rental_days && (
                                                <div className="flex justify-between">
                                                    <span className="text-sm text-gray-600">Max Rental Days:</span>
                                                    <span className="text-sm text-gray-900">
                                                        {product.rental_days} days
                                                    </span>
                                                </div>
                                            )}
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Inventory */}
                            <div className="bg-white rounded-lg shadow-sm p-6">
                                <h3 className="text-lg font-medium text-gray-900 mb-4">Inventory</h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Stock Quantity:</span>
                                        <span className={`text-sm font-medium ${
                                            product.stock_quantity > 10 
                                                ? 'text-green-600' 
                                                : product.stock_quantity > 0 
                                                ? 'text-yellow-600' 
                                                : 'text-red-600'
                                        }`}>
                                            {product.stock_quantity} units
                                        </span>
                                    </div>
                                    
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-600">Category:</span>
                                        <span className="text-sm text-gray-900 capitalize">
                                            {product.category}
                                        </span>
                                    </div>
                                    
                                    {product.weight && (
                                        <div className="flex justify-between">
                                            <span className="text-sm text-gray-600">Weight:</span>
                                            <span className="text-sm text-gray-900">
                                                {product.weight} kg
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Information */}
                    <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Description */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Description</h3>
                            <p className="text-gray-700 text-sm leading-relaxed mb-4">
                                {product.description}
                            </p>
                            
                            {product.detailed_description && (
                                <div>
                                    <h4 className="text-md font-medium text-gray-900 mb-2">Detailed Information</h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {product.detailed_description}
                                    </p>
                                </div>
                            )}
                            
                            {product.care_instructions && (
                                <div className="mt-4">
                                    <h4 className="text-md font-medium text-gray-900 mb-2">Care Instructions</h4>
                                    <p className="text-gray-700 text-sm leading-relaxed">
                                        {product.care_instructions}
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Attributes */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Attributes</h3>
                            
                            {product.colors && product.colors.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Available Colors</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {product.colors.map((color) => (
                                            <span
                                                key={color}
                                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs capitalize"
                                            >
                                                {color}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {product.sizes && product.sizes.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Available Sizes</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {product.sizes.map((size) => (
                                            <span
                                                key={size}
                                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                                            >
                                                {size}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {product.materials && product.materials.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Materials</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {product.materials.map((material) => (
                                            <span
                                                key={material}
                                                className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                                            >
                                                {material}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                            
                            {product.tags && product.tags.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-medium text-gray-900 mb-2">Tags</h4>
                                    <div className="flex flex-wrap gap-1">
                                        {product.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs"
                                            >
                                                #{tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Timestamps */}
                    <div className="mt-8 bg-white rounded-lg shadow-sm p-6">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Product Information</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                            <div>
                                <span className="text-gray-600">Created:</span>
                                <div className="font-medium">
                                    {new Date(product.created_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                            <div>
                                <span className="text-gray-600">Last Updated:</span>
                                <div className="font-medium">
                                    {new Date(product.updated_at).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}
                                </div>
                            </div>
                            <div>
                                <span className="text-gray-600">Product ID:</span>
                                <div className="font-medium">#{product.id}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
