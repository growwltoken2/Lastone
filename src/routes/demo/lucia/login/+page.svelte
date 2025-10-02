<script lang="ts">
	import { enhance } from '$app/forms';
	import type { ActionData } from './$types';

	let { form }: { form: ActionData } = $props();
</script>

<div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-cyan-500 to-teal-400 p-6">
	<!-- Glass Card -->
	<div class="w-full max-w-md bg-white/20 backdrop-blur-xl shadow-2xl rounded-2xl p-8 border border-white/30">
		<div class="text-center mb-8">
			<h1 class="text-4xl font-extrabold text-white drop-shadow">Register</h1>
			<p class="mt-2 text-white/80">Create your account to continue</p>
		</div>

		<form method="post" action="?/register" use:enhance class="space-y-6">
			<!-- Username -->
			<div>
				<label for="username" class="block text-sm font-medium text-white/90 mb-2">Username</label>
				<input
					type="text"
					name="username"
					id="username"
					placeholder="Enter your username"
					required
					class="w-full rounded-lg border border-white/30 bg-white/20 text-white placeholder-white/70 p-3 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
				/>
			</div>

			<!-- Password -->
			<div>
				<label for="password" class="block text-sm font-medium text-white/90 mb-2">Password</label>
				<input
					type="password"
					name="password"
					id="password"
					placeholder="Enter your password"
					required
					class="w-full rounded-lg border border-white/30 bg-white/20 text-white placeholder-white/70 p-3 focus:ring-2 focus:ring-cyan-400 focus:outline-none"
				/>
			</div>

			{#if form?.message}
				<p class="text-center text-sm text-red-200">{form.message}</p>
			{/if}

			<!-- Submit Button -->
			<button
				type="submit"
				class="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 rounded-lg shadow-lg transition"
			>
				Sign Up
			</button>

			<!-- Link to Login -->
			<p class="text-center text-sm text-white/80 mt-4">
				Already have an account?
				<a href="/login" class="text-white font-medium underline hover:text-cyan-200">Login</a>
			</p>
		</form>
	</div>
</div>
