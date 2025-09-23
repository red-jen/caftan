<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class OrderController extends Controller
{
    /**
     * Display a listing of orders for admin
     */
    public function index()
    {
        // Check if user is admin
        if (!Auth::check() || Auth::user()->role !== 'admin') {
            abort(403, 'Unauthorized');
        }

        $orders = Order::with(['user', 'orderItems.product'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders
        ]);
    }

    /**
     * Display the specified order
     */
    public function show(Order $order)
    {
        // Check if user is admin or the order owner
        if (
            !Auth::check() ||
            (Auth::user()->role !== 'admin' && $order->user_id !== Auth::id())
        ) {
            abort(403, 'Unauthorized');
        }

        $order->load(['user', 'orderItems.product']);

        return Inertia::render('Orders/Show', [
            'order' => $order
        ]);
    }

    /**
     * Store a newly created order
     */
    public function store(Request $request)
    {
        // Add extensive logging to debug the issue
        Log::info('Order store method called', [
            'request_data' => $request->all(),
            'user_id' => Auth::id(),
            'is_authenticated' => Auth::check()
        ]);

        // Check if user is authenticated
        if (!Auth::check()) {
            return redirect()->route('login')->with('error', 'Please login to place an order');
        }

        // Validate the request data
        $validatedData = $request->validate([
            'cart_items' => 'required|array|min:1',
            'cart_items.*.product_id' => 'required|integer',
            'cart_items.*.quantity' => 'required|integer|min:1',
            'cart_items.*.price' => 'required|numeric|min:0',
            'cart_items.*.type' => 'sometimes|string|in:buy,rent',
            'cart_items.*.rental_days' => 'sometimes|integer|min:1',
            'cart_items.*.size' => 'sometimes|nullable|string|max:10',
            'cart_items.*.color' => 'sometimes|nullable|string|max:50',
            'cart_items.*.rental_price' => 'sometimes|numeric|min:0',
            'cart_items.*.total_price' => 'sometimes|numeric|min:0',
            'customer_name' => 'required|string|max:255',
            'customer_email' => 'required|email|max:255',
            'customer_phone' => 'required|string|max:20',
            'customer_address' => 'required|string|max:1000',
            'customer_notes' => 'nullable|string|max:1000',
            'rental_start_date' => 'nullable|date',
            'rental_end_date' => 'nullable|date',
        ]);

        Log::info('Validation passed', ['validated_data' => $validatedData]);

        try {
            DB::beginTransaction();

            // Calculate the total amount and determine order type
            $totalAmount = 0;
            $hasRentals = false;
            $hasPurchases = false;
            $securityDeposit = 0;
            $rentalStartDate = null;
            $rentalEndDate = null;

            foreach ($validatedData['cart_items'] as $item) {
                // Use total_price if provided (already calculated), otherwise calculate it
                if (isset($item['total_price']) && $item['total_price'] > 0) {
                    $itemTotal = $item['total_price'];
                } else {
                    $itemTotal = $item['price'] * $item['quantity'];
                }
                $totalAmount += $itemTotal;

                if (isset($item['type']) && $item['type'] === 'rent') {
                    $hasRentals = true;
                    // Calculate security deposit for rental items (example: 20% of item price)
                    $securityDeposit += ($item['price'] * $item['quantity']) * 0.20;
                } else {
                    $hasPurchases = true;
                }
            }

            // Determine order type (database only supports 'purchase' or 'rental')
            $orderType = 'purchase'; // default
            if ($hasRentals && !$hasPurchases) {
                $orderType = 'rental';
            } elseif ($hasRentals && $hasPurchases) {
                // For mixed orders, we'll classify as 'purchase' but track the mix in customer_notes
                $orderType = 'purchase';
            }

            // Set rental dates if provided or calculate from rental days
            if ($hasRentals) {
                if (isset($validatedData['rental_start_date'])) {
                    $rentalStartDate = $validatedData['rental_start_date'];
                } else {
                    $rentalStartDate = now()->addDay()->toDateString(); // Default to tomorrow
                }

                if (isset($validatedData['rental_end_date'])) {
                    $rentalEndDate = $validatedData['rental_end_date'];
                } else {
                    // Calculate end date based on rental days (default 7 days)
                    $totalRentalDays = 7; // Default
                    foreach ($validatedData['cart_items'] as $item) {
                        if (isset($item['rental_days'])) {
                            $totalRentalDays = max($totalRentalDays, $item['rental_days']);
                        }
                    }
                    $rentalEndDate = now()->addDays($totalRentalDays + 1)->toDateString();
                }
            }

            // Generate order number
            $orderNumber = 'ORD-' . date('Ymd') . '-' . str_pad(rand(1, 9999), 4, '0', STR_PAD_LEFT);

            Log::info('Creating order', [
                'order_number' => $orderNumber,
                'total_amount' => $totalAmount,
                'order_type' => $orderType,
                'security_deposit' => $securityDeposit,
                'rental_start_date' => $rentalStartDate,
                'rental_end_date' => $rentalEndDate,
                'user_id' => Auth::id()
            ]);

            // Create the order with all database columns
            $order = Order::create([
                'user_id' => Auth::id(),
                'order_number' => $orderNumber,
                'status' => 'pending',
                'total_amount' => $totalAmount,
                'customer_notes' => $validatedData['customer_notes'] ?? null,
                'admin_notes' => ($hasRentals && $hasPurchases) ? 'Mixed order containing both purchase and rental items' : null,
                'customer_info' => [
                    'name' => $validatedData['customer_name'],
                    'email' => $validatedData['customer_email'],
                    'phone' => $validatedData['customer_phone'],
                    'address' => $validatedData['customer_address'],
                ],
                'order_type' => $orderType,
                'rental_start_date' => $rentalStartDate,
                'rental_end_date' => $rentalEndDate,
                'security_deposit' => $securityDeposit,
                // confirmed_at, ready_at, completed_at will be set when status changes
            ]);

            Log::info('Order created', ['order_id' => $order->id]);

            // Create order items
            foreach ($validatedData['cart_items'] as $item) {
                // Get the product to ensure it exists and get current details
                $product = Product::findOrFail($item['product_id']);

                // Determine the actual price used (rental vs purchase)
                $actualPrice = ($item['type'] === 'rent')
                    ? ($item['rental_price'] ?? $product->rental_price)
                    : ($item['price'] ?? $product->sale_price);

                // Build comprehensive product options
                $productOptions = [
                    'type' => $item['type'] ?? 'buy',
                    'size' => $item['size'] ?? null,
                    'color' => $item['color'] ?? null,
                    'rental_days' => $item['rental_days'] ?? null,
                    'rental_price' => ($item['type'] === 'rent') ? $actualPrice : null,
                    'purchase_price' => ($item['type'] === 'buy') ? $actualPrice : null,
                    'total_price' => $item['total_price'] ?? ($actualPrice * $item['quantity']),
                    'product_sku' => $product->sku ?? null,
                    'product_category' => $product->category ?? null,
                    'selection_details' => [
                        'is_rental_item' => $item['type'] === 'rent',
                        'selected_at' => now()->toISOString(),
                        'price_at_time' => $actualPrice,
                    ]
                ];

                $orderItem = OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'product_name' => $product->name,
                    'quantity' => $item['quantity'],
                    'price' => $actualPrice,
                    'product_image' => $product->main_image ?? null,
                    'product_options' => $productOptions,
                ]);

                Log::info('Order item created with detailed options', [
                    'order_item_id' => $orderItem->id,
                    'product_name' => $product->name,
                    'type' => $item['type'],
                    'color' => $item['color'] ?? 'not specified',
                    'size' => $item['size'] ?? 'not specified',
                    'price' => $actualPrice,
                    'options' => $productOptions
                ]);
            }

            DB::commit();

            // Log the successful order creation
            Log::info('Order created successfully', [
                'order_id' => $order->id,
                'user_id' => Auth::id(),
                'total_amount' => $totalAmount,
                'items_count' => count($validatedData['cart_items'])
            ]);

            // Log the successful order creation
            Log::info('Order created successfully', [
                'order_id' => $order->id,
                'order_number' => $order->order_number,
                'user_id' => Auth::id(),
                'total_amount' => $totalAmount,
                'items_count' => count($validatedData['cart_items'])
            ]);

            // Redirect to order confirmation page with success message
            return redirect()->route('orders.show', $order->id)
                ->with('success', 'Order placed successfully!');
        } catch (\Exception $e) {
            DB::rollBack();

            // Log the error with full details
            Log::error('Order creation failed', [
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'user_id' => Auth::id(),
                'validated_data' => $validatedData ?? null
            ]);

            // Return back with error message
            return back()->withErrors([
                'general' => 'Failed to create order: ' . $e->getMessage()
            ])->withInput();
        }
    }

    /**
     * Update order status (admin only)
     */
    public function updateStatus(Request $request, Order $order)
    {
        if (!Auth::check() || Auth::user()->role !== 'admin') {
            abort(403, 'Unauthorized');
        }

        $request->validate([
            'status' => 'required|in:pending,confirmed,preparing,ready,delivered,cancelled',
            'admin_notes' => 'nullable|string|max:1000'
        ]);

        $updateData = [
            'status' => $request->status
        ];

        // Add admin notes if provided
        if ($request->has('admin_notes')) {
            $updateData['admin_notes'] = $request->admin_notes;
        }

        // Set timestamp columns based on status
        switch ($request->status) {
            case 'confirmed':
                $updateData['confirmed_at'] = now();
                break;
            case 'ready':
                $updateData['ready_at'] = now();
                break;
            case 'delivered':
            case 'completed':
                $updateData['completed_at'] = now();
                break;
        }

        $order->update($updateData);

        return back()->with('success', 'Order status updated successfully');
    }

    /**
     * Show user's orders
     */
    public function userOrders()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        $orders = Order::where('user_id', Auth::id())
            ->with('orderItems.product')
            ->orderBy('created_at', 'desc')
            ->get();

        return Inertia::render('Orders/UserOrders', [
            'orders' => $orders
        ]);
    }

    /**
     * Show order placement form
     */
    public function create()
    {
        if (!Auth::check()) {
            return redirect()->route('login');
        }

        return Inertia::render('Orders/Create', [
            'auth' => [
                'user' => Auth::user()
            ]
        ]);
    }
}
