<script lang="ts">
    import { goto } from '$app/navigation';
    import { cart, type CartItem } from '$lib/stores/cart';

    // Example food list (using richer names/emojis for visual appeal)
    const foods = [
        { name: '🍝 Creamy Carbonara', price: 12.50, description: 'Classic pasta with a rich egg and cheese sauce.' },
        { name: '🍔 Gourmet Beef Burger', price: 9.99, description: 'A juicy patty with all the fixings on a brioche bun.' },
        { name: '🍕 Pepperoni Feast Pizza', price: 15.99, description: 'Hand-tossed crust with generous pepperoni slices.' },
        { name: '🍜 Spicy Tonkotsu Ramen', price: 11.50, description: 'Pork bone broth, tender chashu, and a soft-boiled egg.' }
    ];

    // Reactive Svelte variable for cart items
    let items: CartItem[] = [];

    // Subscribe to store
    cart.subscribe((value) => {
        items = value;
    });

    /**
     * Adds an item to the cart or increments its quantity.
     * @param food - The food item to add.
     */
    function addToCart(food: (typeof foods)[number]) {
        const existing = items.find((item) => item.name === food.name);
        if (existing) {
            existing.qty++;
        } else {
            // Include a fixed price property for consistency if the store needs it
            items.push({ name: food.name, price: food.price, qty: 1 });
        }
        // Use an efficient update for the Svelte store
        cart.update((currentItems) => [...currentItems.filter((item) => item.name !== food.name), existing || { name: food.name, price: food.price, qty: 1 }]);
    }

    /**
     * Decrements item quantity or removes it if quantity is 1.
     * @param item - The cart item to modify.
     */
    function decrementItem(item: CartItem) {
        if (item.qty > 1) {
            item.qty--;
            cart.set([...items]);
        } else {
            removeFromCart(item);
        }
    }

    /**
     * Increments item quantity in the cart.
     * @param item - The cart item to increment.
     */
    function incrementItem(item: CartItem) {
        item.qty++;
        cart.set([...items]);
    }

    /**
     * Removes an item completely from the cart.
     * @param food - The food item to remove.
     */
    function removeFromCart(food: { name: string }) {
        items = items.filter((item) => item.name !== food.name);
        cart.set([...items]);
    }

    /**
     * Handles the checkout process.
     */
    function checkout() {
        if (items.length === 0) {
            alert('🛒 Your cart is empty! Add some delicious food first.');
            return;
        }
        goto('/demo/lucia/checkout');
    }

    // Reactive calculation for total price
    $: total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
</script>

<div class="min-h-screen bg-gray-50 p-4 sm:p-8 text-gray-800">
    <div class="max-w-7xl mx-auto">
        <h1 class="text-4xl font-extrabold mb-10 text-center text-indigo-800">🍽️ Food Menu & Checkout</h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div class="lg:col-span-2">
                <h2 class="text-3xl font-bold mb-6 text-indigo-700">Browse Our Menu</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {#each foods as food}
                        <div class="bg-white rounded-2xl p-6 shadow-xl hover:shadow-2xl transition duration-300 border border-gray-200">
                            <h3 class="text-2xl font-semibold text-indigo-600 mb-1">{food.name}</h3>
                            <p class="text-gray-500 text-sm italic mb-3">{food.description}</p>
                            <div class="flex justify-between items-center">
                                <p class="text-xl font-bold text-green-600">${food.price.toFixed(2)}</p>
                                <button
                                    on:click={() => addToCart(food)}
                                    class="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-5 py-2 rounded-full shadow-md transition transform hover:scale-105 active:scale-100"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    {/each}
                </div>
            </div>

            <div class="lg:col-span-1 sticky top-8 h-fit">
                <div class="bg-white p-6 rounded-2xl shadow-2xl border border-indigo-200">
                    <h2 class="text-2xl font-bold mb-6 text-indigo-700 flex items-center">
                        <span class="mr-2">🛒</span> Your Order
                    </h2>

                    {#if items.length === 0}
                        <div class="text-center p-8 bg-gray-100 rounded-lg">
                            <p class="text-gray-500 italic">Your cart is empty. Start adding some delicious items!</p>
                        </div>
                    {:else}
                        <div class="space-y-4 max-h-96 overflow-y-auto pr-2">
                            {#each items as item (item.name)}
                                <div class="flex items-center justify-between p-3 bg-indigo-50 rounded-xl shadow-sm">
                                    <div class="flex-1 min-w-0">
                                        <p class="font-medium text-gray-800 truncate">{item.name}</p>
                                        <p class="text-sm text-gray-600">${item.price.toFixed(2)} each</p>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <button
                                            on:click={() => decrementItem(item)}
                                            class="bg-indigo-300 hover:bg-indigo-400 text-white w-7 h-7 flex items-center justify-center text-lg rounded-full"
                                            aria-label="Decrease quantity"
                                        >
                                            −
                                        </button>
                                        <span class="w-8 text-center font-semibold text-gray-800">{item.qty}</span>
                                        <button
                                            on:click={() => incrementItem(item)}
                                            class="bg-indigo-300 hover:bg-indigo-400 text-white w-7 h-7 flex items-center justify-center text-lg rounded-full"
                                            aria-label="Increase quantity"
                                        >
                                            +
                                        </button>
                                        <button
                                            on:click={() => removeFromCart(item)}
                                            class="text-red-500 hover:text-red-700 p-1 transition rounded-full"
                                            title="Remove item"
                                            aria-label="Remove item"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                                                <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            {/each}
                        </div>

                        <div class="mt-8 pt-4 border-t border-indigo-200">
                            <div class="flex justify-between items-center mb-4">
                                <p class="text-xl font-semibold text-gray-700">Subtotal</p>
                                <p class="text-2xl font-extrabold text-indigo-800">${total.toFixed(2)}</p>
                            </div>
                            <button
                                on:click={checkout}
                                class="w-full bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-6 py-3 rounded-xl shadow-lg transition transform hover:scale-[1.01] active:scale-100"
                            >
                                <span class="mr-2">💸</span> Checkout Now
                            </button>
                        </div>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</div>