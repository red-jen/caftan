import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import MainLayout from '@/Layouts/MainLayout';

export default function AdminUsers({ auth, users }) {
    const [selectedUser, setSelectedUser] = useState(null);
    const { data, setData, patch, delete: destroy, processing } = useForm();

    const updateRole = (user, newRole) => {
        patch(route('admin.users.update-role', user.id), {
            data: { role: newRole },
            preserveScroll: true,
            onSuccess: () => {
                setSelectedUser(null);
            }
        });
    };

    const deleteUser = (user) => {
        if (confirm(`Are you sure you want to delete ${user.name}?`)) {
            destroy(route('admin.users.delete', user.id), {
                preserveScroll: true
            });
        }
    };

    return (
        <MainLayout auth={auth} title="User Management - Maison Ensemble Admin">
            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <Link
                            href={route('admin.dashboard')}
                            className="text-amber-600 hover:text-amber-700 font-medium transition-colors duration-300 mb-2 inline-block"
                        >
                            ← Back to Dashboard
                        </Link>
                        <h1 className="text-4xl font-bold text-gray-900 font-serif">
                            User <span className="gold-text">Management</span>
                        </h1>
                        <p className="text-lg text-gray-600">
                            Manage user accounts and permissions
                        </p>
                    </div>
                    <div className="bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-2 rounded-full font-semibold">
                        👑 Admin Panel
                    </div>
                </div>

                {/* Users Table */}
                <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-900 font-serif">All Users</h2>
                        <p className="text-gray-600 mt-1">Total: {users.data.length} users</p>
                    </div>
                    
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">User</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Role</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Joined</th>
                                    <th className="text-left py-4 px-6 text-sm font-semibold text-gray-600">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.data.map((user) => (
                                    <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200">
                                        <td className="py-4 px-6">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-600 rounded-full flex items-center justify-center">
                                                    <span className="text-white font-bold">
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </span>
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">{user.name}</div>
                                                    <div className="text-sm text-gray-500">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                                user.role === 'admin' 
                                                    ? 'bg-red-100 text-red-800' 
                                                    : 'bg-green-100 text-green-800'
                                            }`}>
                                                {user.role === 'admin' ? '👑 Admin' : '🛍️ Customer'}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-sm text-gray-600">
                                            {new Date(user.created_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center space-x-3">
                                                {/* Role Toggle */}
                                                <button
                                                    onClick={() => updateRole(user, user.role === 'admin' ? 'customer' : 'admin')}
                                                    disabled={processing || user.id === auth.user.id}
                                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                                                        user.id === auth.user.id
                                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                            : user.role === 'admin'
                                                            ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                                                            : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
                                                    }`}
                                                    title={user.id === auth.user.id ? "Cannot change your own role" : `Make ${user.role === 'admin' ? 'Customer' : 'Admin'}`}
                                                >
                                                    {user.role === 'admin' ? 'Make Customer' : 'Make Admin'}
                                                </button>

                                                {/* Delete Button */}
                                                <button
                                                    onClick={() => deleteUser(user)}
                                                    disabled={processing || user.id === auth.user.id}
                                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-300 ${
                                                        user.id === auth.user.id
                                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                                                    }`}
                                                    title={user.id === auth.user.id ? "Cannot delete your own account" : "Delete user"}
                                                >
                                                    {user.id === auth.user.id ? 'Current User' : 'Delete'}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {users.links && (
                        <div className="p-6 border-t border-gray-200">
                            <div className="flex items-center justify-between">
                                <div className="text-sm text-gray-600">
                                    Showing {users.from} to {users.to} of {users.total} users
                                </div>
                                <div className="flex items-center space-x-2">
                                    {users.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`px-3 py-2 text-sm rounded-lg transition-colors duration-300 ${
                                                link.active
                                                    ? 'bg-amber-600 text-white'
                                                    : link.url
                                                    ? 'text-gray-600 hover:text-amber-600'
                                                    : 'text-gray-400 cursor-not-allowed'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* User Statistics */}
                <div className="grid md:grid-cols-3 gap-6 mt-8">
                    <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-3xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-4xl">🛍️</span>
                            <span className="text-lg font-semibold opacity-90">Customers</span>
                        </div>
                        <div className="text-3xl font-bold mb-1">
                            {users.data.filter(user => user.role === 'customer').length}
                        </div>
                        <div className="text-sm opacity-80">Active customer accounts</div>
                    </div>

                    <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-3xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-4xl">👑</span>
                            <span className="text-lg font-semibold opacity-90">Admins</span>
                        </div>
                        <div className="text-3xl font-bold mb-1">
                            {users.data.filter(user => user.role === 'admin').length}
                        </div>
                        <div className="text-sm opacity-80">Administrator accounts</div>
                    </div>

                    <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl p-6 text-white">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-4xl">📊</span>
                            <span className="text-lg font-semibold opacity-90">Total</span>
                        </div>
                        <div className="text-3xl font-bold mb-1">{users.data.length}</div>
                        <div className="text-sm opacity-80">All registered users</div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
