import React, { useState } from 'react';
import { Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import axios from 'axios';

export default function OrderTest({ auth }) {
    const [isProcessing, setIsProcessing] = useState(false);

    const testOrderSubmission = async () => {
        setIsProcessing(true);
        
        const testOrderData = {
            cart_items: [
                {
                    product_id: 1,
                    quantity: 1,
                    price: 899.00
                },
                {
                    product_id: 2,
                    quantity: 2,
                    price: 459.00
                }
            ],
            customer_name: "Test Customer",
            customer_email: "test@example.com",
            customer_phone: "+1234567890",
            customer_address: "123 Test Street, Test City, TC 12345"
        };

        console.log('Submitting test order:', testOrderData);

        try {
            const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
            
            const response = await axios({
                method: 'POST',
                url: '/orders',
                data: testOrderData,
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                    'Accept': 'application/json'
                }
            });

            console.log('Order submitted successfully:', response.data);
            alert('Order placed successfully!');
            
        } catch (error) {
            console.error('Order submission failed:', error);
            if (error.response) {
                console.error('Response data:', error.response.data);
                alert('Order failed: ' + (error.response.data.message || 'Unknown error'));
            } else {
                alert('Order failed: Network error');
            }
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <MainLayout auth={auth}>
            <Head title="Order Test" />
            <div className="container mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">Order Submission Test</h1>
                
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Test Order Data</h2>
                    <pre className="bg-gray-100 p-4 rounded text-sm mb-4">
{`Cart Items:
- Royal Emerald Caftan (ID: 1) - Qty: 1 - $899.00
- Azure Dreams Kaftan (ID: 2) - Qty: 2 - $459.00

Customer Info:
- Name: Test Customer
- Email: test@example.com
- Phone: +1234567890
- Address: 123 Test Street, Test City, TC 12345`}
                    </pre>
                    
                    <button
                        onClick={testOrderSubmission}
                        disabled={isProcessing}
                        className="bg-blue-600 text-white font-medium py-2 px-6 rounded hover:bg-blue-700 transition disabled:opacity-50"
                    >
                        {isProcessing ? 'Processing...' : 'Submit Test Order'}
                    </button>
                </div>
            </div>
        </MainLayout>
    );
}
