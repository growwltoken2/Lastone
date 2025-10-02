<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<div class="flex min-h-screen bg-gray-50">
	<!-- Sidebar -->
	<aside class="w-64 bg-white shadow-md flex flex-col">
		<div class="p-6 font-bold text-xl border-b">My Dashboard</div>
		<nav class="flex-1 p-4 space-y-3">
			<a href="/dashboard" class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
				<span>🏠</span> Home
			</a>
			<a href="/customers" class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
				<span>👥</span> Customers
			</a>
			<a href="/products" class="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-100">
				<span>📦</span> Products
			</a>
		</nav>
		<form method="post" action="?/logout" use:enhance class="p-4">
			<button class="flex items-center gap-2 w-full p-2 rounded-lg text-red-600 hover:bg-red-50">
				<span>🚪</span> Sign Out
			</button>
		</form>
	</aside>

	<!-- Main Section -->
	<div class="flex-1 flex flex-col">
		<!-- Top Header -->
		<header class="h-16 bg-white shadow-sm flex items-center justify-between px-6">
			<h1 class="text-lg font-semibold">Welcome, {data.user.username}</h1>
			<div class="flex items-center gap-4">
				<span class="text-sm text-gray-600">User ID: {data.user.id}</span>
			</div>
		</header>

		<!-- Dashboard Content -->
		<main class="flex-1 p-6">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<!-- Card 1 -->
				<div class="bg-white rounded-xl shadow p-4 flex items-center gap-4">
					<span class="text-3xl">💵</span>
					<div>
						<p class="text-gray-500 text-sm">Total Sales</p>
						<p class="text-xl font-bold">$12,345</p>
					</div>
				</div>

				<!-- Card 2 -->
				<div class="bg-white rounded-xl shadow p-4 flex items-center gap-4">
					<span class="text-3xl">👥</span>
					<div>
						<p class="text-gray-500 text-sm">Total Customers</p>
						<p class="text-xl font-bold">567</p>
					</div>
				</div>

				<!-- Card 3 -->
				<div class="bg-white rounded-xl shadow p-4 flex items-center gap-4">
					<span class="text-3xl">⚠️</span>
					<div>
						<p class="text-gray-500 text-sm">Low Stock Products</p>
						<p class="text-xl font-bold">8</p>
					</div>
				</div>
			</div>
		</main>
	</div>
</div>
