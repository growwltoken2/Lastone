<script lang="ts">
	import { cart } from '$lib/stores/cart';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { get } from 'svelte/store';

	let customerName = '';
	let contactNumber = '';
	let address = '';
	let paymentMethod = 'Cash';

	function confirmCheckout() {
		const cartItems = get(cart);
		if (cartItems.length === 0) {
			alert('Your cart is empty!');
			return;
		}

		// just temporary: show summary
		alert(`Checkout successful!\n\nName: ${customerName}\nContact: ${contactNumber}\nPayment: ${paymentMethod}`);
		goto('/demo/lucia/Transactions'); // back to transactions after confirm
	}
</script>

<div class="p-8 max-w-xl mx-auto">
	<h1 class="text-2xl font-bold mb-6">🧾 Checkout</h1>

	<div class="space-y-4">
		<label class="block">
			<span class="font-semibold">Customer Name</span>
			<input bind:value={customerName} class="border p-2 rounded w-full" placeholder="Enter your name" />
		</label>

		<label class="block">
			<span class="font-semibold">Contact Number</span>
			<input type="tel" bind:value={contactNumber} class="border p-2 rounded w-full" placeholder="09XXXXXXXXX" />
		</label>

		<label class="block">
			<span class="font-semibold">Address</span>
			<textarea bind:value={address} class="border p-2 rounded w-full" placeholder="Enter address"></textarea>
		</label>

		<label class="block">
			<span class="font-semibold">Payment Method</span>
			<select bind:value={paymentMethod} class="border p-2 rounded w-full">
				<option>Cash</option>
				<option>GCash</option>
				<option>Card</option>
			</select>
		</label>
	</div>

	<h2 class="text-xl font-bold mt-6 mb-3">🛍️ Items</h2>
	<ul class="border p-4 rounded">
		{#each $cart as item}
			<li class="flex justify-between py-1">
				<span>{item.name} x{item.qty}</span>
				<span>₱{item.price * item.qty}</span>
			</li>
		{/each}
	</ul>

	<p class="mt-3 font-semibold">Total: ₱{$cart.reduce((a, b) => a + b.price * b.qty, 0)}</p>

	<button
		on:click={confirmCheckout}
		class="mt-6 bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg w-full"
	>
		Confirm Checkout
	</button>
</div>
