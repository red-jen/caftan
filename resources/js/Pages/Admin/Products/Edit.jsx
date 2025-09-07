import React, { useState } from 'react';
import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';

export default function Edit({ product, categories, sizes, colors, materials }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: product.name || '',
        description: product.description || '',
        detailed_description: product.detailed_description || '',
        sale_price: product.sale_price || '',
        rental_price: product.rental_price || '',
        category: product.category || '',
        status: product.status || 'draft',
        colors: product.colors || [],
        sizes: product.sizes || [],
        materials: product.materials || [],
        stock_quantity: product.stock_quantity || '',
        weight: product.weight || '',
        care_instructions: product.care_instructions || '',
        tags: product.tags || [],
        is_featured: product.is_featured || false,
        is_rental: product.is_rental || false,
        rental_days: product.rental_days || '',
        security_deposit: product.security_deposit || '',
        new_images: [],
        deleted_images: [],
        main_image_index: 0,
    });

    const [currentImages, setCurrentImages] = useState(product.images || []);
    const [newImagePreviews, setNewImagePreviews] = useState([]);
    const [mainImageIndex, setMainImageIndex] = useState(0);
    const [tagInput, setTagInput] = useState('');

    const handleNewImageUpload = (e) => {
        const files = Array.from(e.target.files);
        setData('new_images', files);

        // Create preview URLs
        const previews = files.map(file => URL.createObjectURL(file));
        setNewImagePreviews(previews);
    };

    const removeCurrentImage = (index, imagePath) => {
        const newCurrentImages = [...currentImages];
        newCurrentImages.splice(index, 1);
        setCurrentImages(newCurrentImages);
        
        setData('deleted_images', [...data.deleted_images, imagePath]);
        
        // Adjust main image index if necessary
        if (mainImageIndex >= newCurrentImages.length + newImagePreviews.length) {
            setMainImageIndex(Math.max(0, newCurrentImages.length + newImagePreviews.length - 1));
        }
    };

    const removeNewImage = (index) => {
        const newImages = [...data.new_images];
        const newPreviews = [...newImagePreviews];
        
        newImages.splice(index, 1);
        newPreviews.splice(index, 1);
        
        setData('new_images', newImages);
        setNewImagePreviews(newPreviews);
        
        // Adjust main image index if necessary
        const totalImages = currentImages.length + newImages.length;
        if (mainImageIndex >= totalImages) {
            setMainImageIndex(Math.max(0, totalImages - 1));
        }
    };

    const addTag = () => {
        if (tagInput.trim() && !data.tags.includes(tagInput.trim())) {
            setData('tags', [...data.tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove) => {
        setData('tags', data.tags.filter(tag => tag !== tagToRemove));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        const formData = new FormData();
        
        // Add all form fields
        Object.keys(data).forEach(key => {
            if (key === 'new_images') {
                data.new_images.forEach((image, index) => {
                    formData.append('new_images[]', image);
                });
            } else if (Array.isArray(data[key])) {
                data[key].forEach((item, index) => {
                    formData.append(`${key}[]`, item);
                });
            } else {
                formData.append(key, data[key]);
            }
        });
        
        // Determine main image based on current and new images
        const totalCurrentImages = currentImages.length;
        if (mainImageIndex < totalCurrentImages) {
            // Main image is from current images
            const currentMainImage = currentImages[mainImageIndex];
            const currentMainImageIndex = product.images?.indexOf(currentMainImage) || 0;
            formData.append('main_image_index', currentMainImageIndex);
        } else {
            // Main image is from new images
            const newImageIndex = mainImageIndex - totalCurrentImages;
            formData.append('main_image_index', newImageIndex);
        }
        
        formData.append('_method', 'PATCH');
        
        post(route('admin.products.update', product.id), {
            data: formData,
            forceFormData: true,
        });
    };

    const toggleArrayValue = (array, value, setter) => {
        const newArray = array.includes(value)
            ? array.filter(item => item !== value)
            : [...array, value];
        setter(newArray);
    };

    const getTotalImages = () => currentImages.length + newImagePreviews.length;

    return (
        <AdminLayout
            header={
                <div className="flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-900">Edit Product: {product.name}</h2>
                    <Link
                        href={route('admin.products.show', product.id)}
                        className="text-gray-600 hover:text-gray-900 transition-colors"
                    >
                        ← Back to Product
                    </Link>
                </div>
            }
        >
            <Head title={`Edit ${product.name} - Admin Dashboard`} />

            <div className="py-6">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Basic Information */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-6 border-b border-gray-200 pb-2">
                                Basic Information
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Product Name *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="Enter product name"
                                    />
                                    {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Category *
                                    </label>
                                    <select
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                    >
                                        <option value="">Select Category</option>
                                        {categories.map((category) => (
                                            <option key={category.value} value={category.value}>
                                                {category.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Description *
                                    </label>
                                    <textarea
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="Brief product description"
                                    />
                                    {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Detailed Description
                                    </label>
                                    <textarea
                                        value={data.detailed_description}
                                        onChange={(e) => setData('detailed_description', e.target.value)}
                                        rows={4}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="Detailed product information, materials, craftsmanship, etc."
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Current Images */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-6 border-b border-gray-200 pb-2">
                                Product Images
                            </h3>
                            
                            {/* Current Images */}
                            {currentImages.length > 0 && (
                                <div className="mb-6">
                                    <h4 className="text-md font-medium text-gray-700 mb-3">Current Images</h4>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                        {currentImages.map((image, index) => (
                                            <div key={`current-${index}`} className="relative">
                                                <img
                                                    src={`/storage/${image}`}
                                                    alt={`Current ${index + 1}`}
                                                    className={`w-full h-32 object-cover rounded-lg border-2 ${
                                                        index === mainImageIndex ? 'border-amber-500' : 'border-gray-200'
                                                    }`}
                                                />
                                                <div className="absolute top-2 right-2 flex space-x-1">
                                                    {index === mainImageIndex && (
                                                        <span className="bg-amber-500 text-white text-xs px-2 py-1 rounded">
                                                            Main
                                                        </span>
                                                    )}
                                                    <button
                                                        type="button"
                                                        onClick={() => removeCurrentImage(index, image)}
                                                        className="bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                                                    >
                                                        ×
                                                    </button>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setMainImageIndex(index)}
                                                    className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg"
                                                    title="Set as main image"
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Add New Images */}
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Add New Images
                                    </label>
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleNewImageUpload}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                    />
                                    <p className="text-sm text-gray-500 mt-1">
                                        Select additional images to add to the product.
                                    </p>
                                </div>

                                {newImagePreviews.length > 0 && (
                                    <div>
                                        <h4 className="text-md font-medium text-gray-700 mb-3">New Images</h4>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                            {newImagePreviews.map((preview, index) => {
                                                const actualIndex = currentImages.length + index;
                                                return (
                                                    <div key={`new-${index}`} className="relative">
                                                        <img
                                                            src={preview}
                                                            alt={`New ${index + 1}`}
                                                            className={`w-full h-32 object-cover rounded-lg border-2 ${
                                                                actualIndex === mainImageIndex ? 'border-amber-500' : 'border-gray-200'
                                                            }`}
                                                        />
                                                        <div className="absolute top-2 right-2 flex space-x-1">
                                                            {actualIndex === mainImageIndex && (
                                                                <span className="bg-amber-500 text-white text-xs px-2 py-1 rounded">
                                                                    Main
                                                                </span>
                                                            )}
                                                            <button
                                                                type="button"
                                                                onClick={() => removeNewImage(index)}
                                                                className="bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                                                            >
                                                                ×
                                                            </button>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => setMainImageIndex(actualIndex)}
                                                            className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all rounded-lg"
                                                            title="Set as main image"
                                                        />
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Pricing & Rental */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-6 border-b border-gray-200 pb-2">
                                Pricing & Rental Options
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Sale Price *
                                    </label>
                                    <div className="relative">
                                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                        <input
                                            type="number"
                                            step="0.01"
                                            value={data.sale_price}
                                            onChange={(e) => setData('sale_price', e.target.value)}
                                            className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="0.00"
                                        />
                                    </div>
                                    {errors.sale_price && <p className="text-red-500 text-sm mt-1">{errors.sale_price}</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Stock Quantity *
                                    </label>
                                    <input
                                        type="number"
                                        value={data.stock_quantity}
                                        onChange={(e) => setData('stock_quantity', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="0"
                                    />
                                    {errors.stock_quantity && <p className="text-red-500 text-sm mt-1">{errors.stock_quantity}</p>}
                                </div>

                                <div className="md:col-span-2">
                                    <label className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={data.is_rental}
                                            onChange={(e) => setData('is_rental', e.target.checked)}
                                            className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                        />
                                        <span className="text-sm font-medium text-gray-700">
                                            Available for Rental
                                        </span>
                                    </label>
                                </div>

                                {data.is_rental && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Rental Price (per day)
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={data.rental_price}
                                                    onChange={(e) => setData('rental_price', e.target.value)}
                                                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    placeholder="0.00"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Maximum Rental Days
                                            </label>
                                            <input
                                                type="number"
                                                value={data.rental_days}
                                                onChange={(e) => setData('rental_days', e.target.value)}
                                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                placeholder="7"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Security Deposit
                                            </label>
                                            <div className="relative">
                                                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                                                <input
                                                    type="number"
                                                    step="0.01"
                                                    value={data.security_deposit}
                                                    onChange={(e) => setData('security_deposit', e.target.value)}
                                                    className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                                    placeholder="0.00"
                                                />
                                            </div>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Product Attributes */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-6 border-b border-gray-200 pb-2">
                                Product Attributes
                            </h3>
                            
                            <div className="space-y-6">
                                {/* Colors */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Available Colors
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        {colors.map((color) => (
                                            <label key={color.value} className="flex items-center space-x-2 p-2 border rounded-lg hover:bg-gray-50 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={data.colors.includes(color.value)}
                                                    onChange={() => toggleArrayValue(data.colors, color.value, (newColors) => setData('colors', newColors))}
                                                    className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                                />
                                                <div
                                                    className="w-4 h-4 rounded-full border border-gray-300"
                                                    style={{ backgroundColor: color.hex }}
                                                />
                                                <span className="text-sm">{color.label}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Sizes */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Available Sizes
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        {sizes.map((size) => (
                                            <button
                                                key={size}
                                                type="button"
                                                onClick={() => toggleArrayValue(data.sizes, size, (newSizes) => setData('sizes', newSizes))}
                                                className={`px-3 py-1 text-sm rounded-lg border transition-colors ${
                                                    data.sizes.includes(size)
                                                        ? 'bg-amber-100 border-amber-500 text-amber-700'
                                                        : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Materials */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-3">
                                        Materials
                                    </label>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                                        {materials.map((material) => (
                                            <label key={material} className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    checked={data.materials.includes(material)}
                                                    onChange={() => toggleArrayValue(data.materials, material, (newMaterials) => setData('materials', newMaterials))}
                                                    className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                                />
                                                <span className="text-sm">{material}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Details */}
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-6 border-b border-gray-200 pb-2">
                                Additional Details
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Weight (kg)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={data.weight}
                                        onChange={(e) => setData('weight', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="0.00"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Status
                                    </label>
                                    <select
                                        value={data.status}
                                        onChange={(e) => setData('status', e.target.value)}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                    >
                                        <option value="draft">Draft</option>
                                        <option value="active">Active</option>
                                        <option value="inactive">Inactive</option>
                                    </select>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Care Instructions
                                    </label>
                                    <textarea
                                        value={data.care_instructions}
                                        onChange={(e) => setData('care_instructions', e.target.value)}
                                        rows={3}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                        placeholder="How to care for this caftan..."
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Tags
                                    </label>
                                    <div className="flex space-x-2 mb-2">
                                        <input
                                            type="text"
                                            value={tagInput}
                                            onChange={(e) => setTagInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                                            placeholder="Add a tag..."
                                        />
                                        <button
                                            type="button"
                                            onClick={addTag}
                                            className="px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
                                        >
                                            Add
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {data.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm flex items-center space-x-1"
                                            >
                                                <span>{tag}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => removeTag(tag)}
                                                    className="text-gray-500 hover:text-red-500"
                                                >
                                                    ×
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="md:col-span-2">
                                    <label className="flex items-center space-x-2">
                                        <input
                                            type="checkbox"
                                            checked={data.is_featured}
                                            onChange={(e) => setData('is_featured', e.target.checked)}
                                            className="rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                                        />
                                        <span className="text-sm font-medium text-gray-700">
                                            Featured Product
                                        </span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="flex justify-end space-x-4">
                            <Link
                                href={route('admin.products.show', product.id)}
                                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {processing ? 'Updating...' : 'Update Product'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
