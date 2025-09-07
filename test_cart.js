// Test script to add items to cart for testing order functionality

// Sample cart items based on the seeded products
const testCartItems = {
    items: [
        {
            id: 1,
            name: "Royal Emerald Caftan",
            price: 899.00,
            rental_price: 89.00,
            main_image: null,
            size: "M",
            color: "Emerald Green",
            quantity: 1,
            type: "buy",
            rentalDays: 1,
            is_rental: false,
            totalPrice: 899.00,
            cartId: Date.now()
        },
        {
            id: 2,
            name: "Azure Dreams Kaftan",
            price: 459.00,
            rental_price: 45.00,
            main_image: null,
            size: "L",
            color: "Azure Blue",
            quantity: 2,
            type: "buy",
            rentalDays: 1,
            is_rental: false,
            totalPrice: 918.00,
            cartId: Date.now() + 1
        }
    ],
    wishlist: []
};

// Save to localStorage
localStorage.setItem('qeftan_cart', JSON.stringify(testCartItems));

console.log('Test cart items added to localStorage');
console.log('Cart:', testCartItems);
