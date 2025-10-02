<script lang="ts">
    // SvelteKit component props
    export let data: { user: { username: string } };

    // --- Types ---
    interface CartItem {
        id: number;
        name: string;
        price: number;
        qty: number;
    }

    // --- Cart State ---
    let cartItems: CartItem[] = [
        { id: 101, name: "🍝 Carbonara Pasta", price: 12.00, qty: 1 },
        { id: 102, name: "🍔 Gourmet Burger", price: 8.50, qty: 2 },
        { id: 103, name: "🍕 Margherita Pizza", price: 15.00, qty: 1 },
    ];

    // --- Reactive Calculations ---
    $: subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
    $: totalItems = cartItems.length;
    $: totalQuantity = cartItems.reduce((sum, item) => sum + item.qty, 0);


    // --- Cart Management Functions ---

    function updateQuantity(id: number, delta: number) {
        cartItems = cartItems.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.qty + delta);
                return { ...item, qty: newQty };
            }
            return item;
        });
    }

    function removeItem(id: number) {
        cartItems = cartItems.filter(item => item.id !== id);
    }
</script>

<div class="p-4 md:p-8 max-w-6xl mx-auto">
    <h1 class="text-3xl font-extrabold mb-8 text-gray-800 border-b pb-2">
        🛒 Your Shopping Cart 
        {#if data.user}
            <span class="text-lg font-medium text-gray-500">({data.user.username})</span>
        {/if}
    </h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
                <div class="lg:col-span-2">
            <div class="bg-white rounded-xl shadow-lg overflow-hidden border">
                
                {#if totalItems > 0}
                    <table class="w-full text-center table-auto">
                        <thead class="bg-gray-50 border-b border-gray-200 text-sm uppercase text-gray-600">
                            <tr>
                                <th class="text-left p-4">Product</th>
                                <th class="p-4">Price</th>
                                <th class="p-4">Quantity</th>
                                <th class="p-4">Subtotal</th>
                                <th class="p-4">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {#each cartItems as item (item.id)}
                                <tr class="border-t hover:bg-gray-50 transition duration-150">
                                    <td class="p-4 text-left font-semibold text-gray-800">{item.name}</td>
                                    <td class="p-4 text-gray-600">${item.price.toFixed(2)}</td>
                                    <td class="p-4">
                                        <div class="flex items-center justify-center space-x-1">
                                            <button 
                                                on:click={() => updateQuantity(item.id, -1)}
                                                class="bg-gray-200 text-gray-700 w-6 h-6 rounded hover:bg-gray-300 disabled:opacity-50"
                                                disabled={item.qty <= 1}
                                            >
                                                -
                                            </button>
                                            <span class="w-8 font-bold text-lg">{item.qty}</span>
                                            <button 
                                                on:click={() => updateQuantity(item.id, 1)}
                                                class="bg-gray-200 text-gray-700 w-6 h-6 rounded hover:bg-gray-300"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </td>
                                    <td class="p-4 font-extrabold text-lg">${(item.price * item.qty).toFixed(2)}</td>
                                    <td class="p-4">
                                        <button on:click={() => removeItem(item.id)} class="text-red-500 hover:text-red-700 transition duration-150">
                                            🗑️ Remove
                                        </button>
                                    </td>
                                </tr>
                            {/each}
                        </tbody>
                    </table>
                {:else}
                    <div class="p-12 text-center text-gray-500 text-lg">
                        <p class="mb-4">Your cart is currently empty. Start shopping!</p>
                        </div>
                {/if}
            </div>
        </div>

                <div class="lg:col-span-1">
            <div class="sticky top-8 p-6 bg-blue-50 rounded-xl shadow-lg border border-blue-200">
                <h2 class="text-xl font-bold mb-4 text-blue-800">Order Summary</h2>
                
                <div class="space-y-3 text-lg">
                    <div class="flex justify-between text-gray-600">
                        <span>Distinct Items:</span>
                        <span class="font-bold">{totalItems}</span>
                    </div>
                    <div class="flex justify-between text-gray-600">
                        <span>Total Quantity:</span>
                        <span class="font-bold">{totalQuantity}</span>
                    </div>
                    <div class="flex justify-between pt-4 border-t border-blue-200">
                        <span class="text-xl font-extrabold text-blue-900">Cart Subtotal:</span>
                        <span class="text-xl font-extrabold text-blue-700">${subtotal.toFixed(2)}</span>
                    </div>
                </div>
                
                <a href="/app/Cart/Checkout" class="block">
                    <button 
                        class="w-full mt-6 bg-blue-600 text-white font-semibold py-3 rounded-xl shadow-md hover:bg-blue-700 transition duration-200"
                        disabled={totalItems === 0}
                    >
                        Proceed to Checkout →
                    </button>
                </a>
            </div>
        </div>
    </div>
</div>