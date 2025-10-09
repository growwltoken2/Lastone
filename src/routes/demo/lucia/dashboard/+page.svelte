<script lang="ts">
  export let username: string = "User"; // This will come from your login
</script>

<div class="min-h-screen bg-yellow-50 flex flex-col items-center p-6">
  <!-- Header -->
  <header class="w-full max-w-4xl flex justify-between items-center py-4 px-6 bg-white rounded-xl shadow-md mb-6">
    <h1 class="text-2xl font-bold text-orange-600">🍴 Food Dashboard</h1>
    <span class="text-gray-600">Welcome, <span class="font-semibold">{username}</span>!</span>
  </header>

  <!-- Main Buttons -->
  <main class="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    <!-- Cart -->
    <a href="/demo/lucia/Transactions" class="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 hover:scale-105 transition transform">
      <span class="text-4xl">🛒</span>
      <span class="mt-2 font-semibold text-gray-700">Cart</span>
    </a>

    <!-- Checkout -->
    <a href="/demo/lucia/checkout" class="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 hover:scale-105 transition transform">
      <span class="text-4xl">💳</span>
      <span class="mt-2 font-semibold text-gray-700">Checkout</span>
    </a>

    <!-- Transactions -->
    <a href="/demo/lucia/transactions" class="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 hover:scale-105 transition transform">
      <span class="text-4xl">📄</span>
      <span class="mt-2 font-semibold text-gray-700">Transactions</span>
    </a>

    <!-- Optional: Add more dashboard feature here -->
    <a href="h" class="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-6 hover:scale-105 transition transform opacity-50 cursor-not-allowed">
      <span class="text-4xl">⚙️</span>
      <span class="mt-2 font-semibold text-gray-400">Settings</span>
    </a>
  </main>

  <!-- Footer -->
  <footer class="mt-auto text-gray-500 text-sm pt-6">
    &copy; {new Date().getFullYear()} My Food System
  </footer>
</div>
