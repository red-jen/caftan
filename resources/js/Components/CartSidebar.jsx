import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Link, usePage } from '@inertiajs/react';
import { useCart } from '@/Contexts/CartContext';

export default function CartSidebar({ isOpen, onClose }) {
    const { items, removeFromCart, updateQuantity, getCartTotal, clearCart } = useCart();

    return (
        <Transition.Root show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-in-out duration-500"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in-out duration-500"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-hidden">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
                            <Transition.Child
                                as={Fragment}
                                enter="transform transition ease-in-out duration-500 sm:duration-700"
                                enterFrom="translate-x-full"
                                enterTo="translate-x-0"
                                leave="transform transition ease-in-out duration-500 sm:duration-700"
                                leaveFrom="translate-x-0"
                                leaveTo="translate-x-full"
                            >
                                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                                    <div className="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                                        {/* Header */}
                                        <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                                            <div className="flex items-start justify-between">
                                                <Dialog.Title className="text-2xl font-bold text-gray-900 font-serif">
                                                    Shopping Cart
                                                </Dialog.Title>
                                                <div className="ml-3 flex h-7 items-center">
                                                    <button
                                                        type="button"
                                                        className="relative -m-2 p-2 text-gray-400 hover:text-gray-500"
                                                        onClick={onClose}
                                                    >
                                                        <span className="absolute -inset-0.5" />
                                                        <span className="sr-only">Close panel</span>
                                                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="mt-8">
                                                <div className="flow-root">
                                                    {items.length === 0 ? (
                                                        <div className="text-center py-12">
                                                            <div className="w-24 h-24 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                                                                <svg className="w-12 h-12 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                                                                </svg>
                                                            </div>
                                                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h3>
                                                            <p className="text-gray-600 mb-6">Add some beautiful caftans to get started!</p>
                                                            <Link
                                                                href="/collection"
                                                                onClick={onClose}
                                                                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-full font-medium hover:from-amber-700 hover:to-orange-700 transition-all duration-300"
                                                            >
                                                                Browse Collection
                                                            </Link>
                                                        </div>
                                                    ) : (
                                                        <ul role="list" className="-my-6 divide-y divide-gray-200">
                                                            {items.map((item) => (
                                                                <li key={item.cartId} className="flex py-6">
                                                                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-2xl bg-gray-200">
                                                                        {item.image ? (
                                                                            <img
                                                                                src={`/storage/${item.image}`}
                                                                                alt={item.name}
                                                                                className="h-full w-full object-cover object-center"
                                                                            />
                                                                        ) : (
                                                                            <div className="h-full w-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
                                                                                <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                                                </svg>
                                                                            </div>
                                                                        )}
                                                                    </div>

                                                                    <div className="ml-4 flex flex-1 flex-col">
                                                                        <div>
                                                                            <div className="flex justify-between text-base font-medium text-gray-900">
                                                                                <h3 className="font-semibold">{item.name}</h3>
                                                                                <p className="ml-4 text-amber-600 font-bold">
                                                                                    ${item.totalPrice.toFixed(2)}
                                                                                </p>
                                                                            </div>
                                                                            <div className="mt-1 text-sm text-gray-500 space-y-1">
                                                                                {item.size && <p>Size: {item.size}</p>}
                                                                                {item.color && <p>Color: {item.color}</p>}
                                                                                {item.type === 'rent' && <p>Rental: {item.rentalDays} day(s)</p>}
                                                                                <p className="text-xs">
                                                                                    {item.type === 'rent' ? 'Rental' : 'Purchase'}
                                                                                </p>
                                                                            </div>
                                                                        </div>
                                                                        <div className="flex flex-1 items-end justify-between text-sm">
                                                                            <div className="flex items-center border border-gray-300 rounded-lg">
                                                                                <button
                                                                                    onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                                                                                    className="px-2 py-1 text-gray-500 hover:text-amber-600 transition-colors duration-200"
                                                                                >
                                                                                    −
                                                                                </button>
                                                                                <span className="px-3 py-1 text-gray-900 font-medium">
                                                                                    {item.quantity}
                                                                                </span>
                                                                                <button
                                                                                    onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                                                                                    className="px-2 py-1 text-gray-500 hover:text-amber-600 transition-colors duration-200"
                                                                                >
                                                                                    +
                                                                                </button>
                                                                            </div>

                                                                            <div className="flex">
                                                                                <button
                                                                                    type="button"
                                                                                    onClick={() => removeFromCart(item.cartId)}
                                                                                    className="font-medium text-red-600 hover:text-red-500 transition-colors duration-200"
                                                                                >
                                                                                    Remove
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Footer */}
                                        {items.length > 0 && (
                                            <div className="border-t border-gray-200 py-6 px-4 sm:px-6">
                                                <div className="flex justify-between text-base font-medium text-gray-900 mb-4">
                                                    <p className="text-lg">Subtotal</p>
                                                    <p className="text-2xl font-bold text-amber-600">
                                                        ${getCartTotal().toFixed(2)}
                                                    </p>
                                                </div>
                                                <p className="mt-0.5 text-sm text-gray-500 mb-6">
                                                    Shipping and taxes calculated at checkout.
                                                </p>
                                                <div className="space-y-3">
                                                    <Link
                                                        href="/orders/create"
                                                        className="w-full flex justify-center items-center rounded-2xl border border-transparent bg-gradient-to-r from-amber-600 to-orange-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:from-amber-700 hover:to-orange-700 transition-all duration-300"
                                                    >
                                                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l-1 7H6l-1-7z" />
                                                        </svg>
                                                        Place Order
                                                    </Link>
                                                    <Link
                                                        href={route('cart')}
                                                        onClick={onClose}
                                                        className="w-full flex justify-center items-center rounded-2xl border-2 border-amber-600 px-6 py-3 text-base font-medium text-amber-600 hover:bg-amber-50 transition-all duration-300"
                                                    >
                                                        View Cart Details
                                                    </Link>
                                                    <div className="flex">
                                                        <Link
                                                            href="/collection"
                                                            onClick={onClose}
                                                            className="flex-1 text-center px-6 py-3 text-amber-600 font-medium hover:text-amber-700 transition-colors duration-300"
                                                        >
                                                            Continue Shopping
                                                        </Link>
                                                        <button
                                                            onClick={clearCart}
                                                            className="flex-1 text-center px-6 py-3 text-red-600 font-medium hover:text-red-700 transition-colors duration-300"
                                                        >
                                                            Clear Cart
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    );
}
