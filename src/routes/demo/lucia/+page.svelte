<script lang="ts">
	import { enhance } from '$app/forms';
	import type { PageServerData } from './$types';

	let { data }: { data: PageServerData } = $props();
</script>

<div class="flex min-h-screen bg-gray-100">
	<!-- Sidebar -->
	<aside class="w-64 bg-gradient-to-b from-indigo-600 to-indigo-800 text-white flex flex-col">
		<div class="p-6 font-bold text-2xl border-b border-indigo-500">
			POS Dashboard
		</div>
		<nav class="flex-1 p-4 space-y-2">
			<a href="/dashboard" class="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-700 transition">
				<span>🏠</span> Home
			</a>
			<a href="/customers" class="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-700 transition">
				<span>👥</span> Customers
			</a>
			<a href="/products" class="flex items-center gap-3 p-2 rounded-lg hover:bg-indigo-700 transition">
				<span>📦</span> Products
			</a>
		</nav>
		<form method="post" action="?/logout" use:enhance class="p-4">
			<button class="flex items-center gap-2 w-full p-2 rounded-lg bg-red-500 hover:bg-red-600 transition">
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
				<span class="text-sm text-gray-600">ID: {data.user.id}</span>
				<!-- Avatar dropdown -->
				<div class="relative group">
					<div class="w-10 h-10 bg-indigo-500 text-white rounded-full flex items-center justify-center cursor-pointer">
						{data.user.username.charAt(0).toUpperCase()}
					</div>
					<div class="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-lg hidden group-hover:block">
						<a href="/profile" class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</a>
						<form method="post" action="?/logout" use:enhance>
							<button class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50">Sign Out</button>
						</form>
					</div>
				</div>
			</div>
		</header>

		<!-- Dashboard Content -->
		<main class="flex-1 p-6">
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				<!-- Card 1 -->
				<div class="bg-white rounded-xl shadow p-6 flex items-center gap-4 hover:shadow-lg transition">
					<span class="text-4xl">💵</span>
					<div>
						<p class="text-gray-500 text-sm">Total Sales</p>
						<p class="text-2xl font-bold">$12,345</p>
					</div>
				</div>

				<!-- Card 2 -->
				<div class="bg-white rounded-xl shadow p-6 flex items-center gap-4 hover:shadow-lg transition">
					<span class="text-4xl">👥</span>
					<div>
						<p class="text-gray-500 text-sm">Total Customers</p>
						<p class="text-2xl font-bold">567</p>
					</div>
				</div>

				<!-- Card 3 -->
				<div class="bg-white rounded-xl shadow p-6 flex items-center gap-4 hover:shadow-lg transition">
					<span class="text-4xl">⚠️</span>
					<div>
						<p class="text-gray-500 text-sm">Low Stock</p>
						<p class="text-2xl font-bold">8</p>
					</div>
				</div>
			</div>
		</main>
	</div>
</div>
