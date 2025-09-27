<script lang="ts">
  import { goto } from '$app/navigation';
  import { auth } from '$lib/stores/auth';
  import { signup } from '$lib/api';
  import { validateEmail, validatePassword, validateRecipeTitle } from '$lib/utils';

  let username = '';
  let email = '';
  let password = '';
  let error = '';

  async function handleSignup() {
    error = validateRecipeTitle(username) || validateEmail(email) || validatePassword(password) || '';
    if (error) return;

    try {
      const user = await signup(username, email, password);
      auth.set({ user, token: '' });
      goto('/login');
    } catch (err) {
      error = 'Signup failed';
    }
  }
</script>

<div class="max-w-md mx-auto bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
  <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">Signup</h2>
  {#if error}
    <p class="text-red-500 mb-4">{error}</p>
  {/if}
  <form on:submit|preventDefault={handleSignup} class="space-y-4">
    <div>
      <label for="username" class="block text-gray-700 dark:text-gray-300">Username</label>
      <input
        id="username"
        type="text"
        bind:value={username}
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
        required
      />
    </div>
    <div>
      <label for="email" class="block text-gray-700 dark:text-gray-300">Email</label>
      <input
        id="email"
        type="email"
        bind:value={email}
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
        required
      />
    </div>
    <div>
      <label for="password" class="block text-gray-700 dark:text-gray-300">Password</label>
      <input
        id="password"
        type="password"
        bind:value={password}
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
        required
      />
    </div>
    <button type="submit" class="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
      Signup
    </button>
  </form>
  <p class="mt-4 text-gray-600 dark:text-gray-300">
    Already have an account? <a href="/login" class="text-blue-500 hover:underline">Login</a>
  </p>
</div>