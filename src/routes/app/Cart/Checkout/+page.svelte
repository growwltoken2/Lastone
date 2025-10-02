<script lang="ts">
  // --- Types ---
  interface OrderItem {
    id: number;
    name: string;
    price: number;
    qty: number;
  }

  // --- Form State ---
  let customerName: string = "";
  let contactNumber: string = "";
  let address: string = "";
  let paymentMethod: string = "Cash on Delivery";

  // --- Order Data (Reactive) ---
  let orderedItems: OrderItem[] = [
    { id: 1, name: "🍝 Carbonara Pasta", price: 12.50, qty: 1 },
    { id: 2, name: "🍔 Gourmet Burger", price: 8.00, qty: 2 },
    { id: 3, name: "🥤 Large Soda", price: 3.00, qty: 1 },
  ];

  // Constant for tax/service fee
  const TAX_RATE = 0.05; // 5%

  // --- Reactive Calculations ---
  $: subTotal = orderedItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  $: tax = subTotal * TAX_RATE;
  $: grandTotal = subTotal + tax;

  // --- Functions ---
  function updateQuantity(id: number, delta: number) {
    orderedItems = orderedItems.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    });
  }

  function submitOrder() {
    if (!customerName.trim()) {
      alert("Please enter your Customer Name to proceed with the order.");
      return;
    }
    console.log("Order Submitted!", {
      customer: customerName,
      total: grandTotal.toFixed(2),
      payment: paymentMethod
    });

    // Reset form state
    customerName = "";
    contactNumber = "";
    address = "";
    paymentMethod = "Cash on Delivery";
  }
</script>

<div class="p-4 md:p-8 max-w-xl mx-auto bg-white shadow-2xl rounded-xl border border-gray-100">
  <h1 class="text-3xl font-extrabold mb-8 text-gray-800 border-b pb-2 flex items-center justify-center">
    📦 Secure Checkout
  </h1>

    <form class="grid grid-cols-1 gap-8" on:submit|preventDefault={submitOrder}>
    
        <div>
      <h2 class="text-xl font-bold mb-5 text-blue-700 text-center uppercase tracking-wide border-b pb-2">Shipping Information</h2>
      
            <div class="mb-4">
        <label for="customerName" class="block mb-1 font-medium text-gray-700">Customer Name <span class="text-red-500">*</span></label>
        <input
          id="customerName"
          type="text"
          bind:value={customerName}
          placeholder="Enter your full name"
          class="w-full border-gray-300 border-2 rounded-lg p-3 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          required
        />
      </div>

            <div class="mb-4">
        <label for="contactNumber" class="block mb-1 font-medium text-gray-700">Contact Number</label>
        <input
          id="contactNumber"
          type="tel"
          bind:value={contactNumber}
          placeholder="(+XX) XXXXXXX"
          class="w-full border-gray-300 border-2 rounded-lg p-3"
        />
      </div>

            <div class="mb-4">
        <label for="address" class="block mb-1 font-medium text-gray-700">Delivery Address</label>
        <textarea
          id="address"
          bind:value={address}
          placeholder="Street address, city, and zip code"
          rows="3"
          class="w-full border-gray-300 border-2 rounded-lg p-3 resize-none"
        ></textarea>
      </div>

            <div>
        <label for="paymentMethod" class="block mb-1 font-medium text-gray-700">Payment Method</label>
        <select
          id="paymentMethod"
          bind:value={paymentMethod}
          class="w-full border-gray-300 border-2 rounded-lg p-3 appearance-none bg-white"
        >
          <option>Cash on Delivery</option>
          <option>Credit Card</option>
          <option>GCash / PayPal</option>
        </select>
      </div>
    </div>
    
    <hr class="my-6 border-gray-200">

        <div class="mt-4">
      <h2 class="text-xl font-bold mb-5 text-blue-700 text-center uppercase tracking-wide border-b pb-2">Order Summary</h2>
      
            <div class="p-4 bg-gray-50 rounded-xl shadow-inner mb-6 border border-gray-200">
        <ul class="space-y-3">
          {#each orderedItems as item (item.id)}
            <li class="flex items-center justify-between border-b pb-2 last:border-b-0 last:pb-0">
              <span class="flex-1 mr-4 font-medium text-gray-700">{item.name}</span>
              
                            <div class="flex items-center space-x-2">
                <button type="button" on:click={() => updateQuantity(item.id, -1)} class="bg-gray-200 p-1 rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-300 disabled:opacity-50" disabled={item.qty <= 1}>-</button>
                <span class="font-bold w-4 text-center">{item.qty}</span>
                <button type="button" on:click={() => updateQuantity(item.id, 1)} class="bg-gray-200 p-1 rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-green-300">+</button>
              </div>
              
              <span class="ml-4 w-16 text-right font-bold text-gray-800">${(item.price * item.qty).toFixed(2)}</span>
            </li>
          {/each}
        </ul>
      </div>

            <div class="space-y-2 text-gray-600">
        <div class="flex justify-between">
          <span>Subtotal:</span>
          <span class="font-medium">${subTotal.toFixed(2)}</span>
        </div>
        <div class="flex justify-between">
          <span>Tax/Fee ({TAX_RATE * 100}%):</span>
          <span class="font-medium">${tax.toFixed(2)}</span>
        </div>
        <div class="flex justify-between pt-3 border-t-2 border-dashed border-gray-300 mt-3">
          <span class="text-xl font-extrabold text-gray-800">Grand Total:</span>
          <span class="text-xl font-extrabold text-green-600">${grandTotal.toFixed(2)}</span>
        </div>
      </div>

            <button
        type="submit"
        class="mt-8 w-full bg-green-600 text-white font-semibold py-4 rounded-xl shadow-lg hover:bg-green-700 transition duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-4 focus:ring-green-300"
      >
        Place Order Now (${grandTotal.toFixed(2)})
      </button>
    </div>
  </form>
</div>