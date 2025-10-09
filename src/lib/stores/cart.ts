import { writable } from 'svelte/store';

// Define the type for items in the cart
export interface CartItem {
	name: string;
	price: number;
	qty: number;
}

// Create a writable store to hold cart items
export const cart = writable<CartItem[]>([]);
