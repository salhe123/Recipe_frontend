<script lang="ts">
  import { page } from '$app/stores';
  import { auth } from '$lib/stores/auth';
  import ThemeToggle from './ThemeToggle.svelte';

  let isOpen = $state(false);
</script>

<nav class="bg-gray-800 dark:bg-gray-900 text-white p-4">
  <div class="container mx-auto flex justify-between items-center">
    <a href="/" class="text-2xl font-bold">RecipeApp</a>
    <button 
      class="md:hidden focus:outline-none" 
      on:click={() => (isOpen = !isOpen)}
      aria-label="Toggle menu"
    >
      <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
      </svg>
    </button>
    <div class="{isOpen ? 'block' : 'hidden'} md:flex md:items-center space-x-4">
      <a href="/recipes" class="hover:text-gray-300 {$page.url.pathname === '/recipes' ? 'font-bold' : ''}">Recipes</a>
      <a href="/categories" class="hover:text-gray-300 {$page.url.pathname.startsWith('/categories') ? 'font-bold' : ''}">Categories</a>
      {#if $auth.user}
        <a href="/profile/{$auth.user.id}" class="hover:text-gray-300 {$page.url.pathname.startsWith('/profile') ? 'font-bold' : ''}">Profile</a>
        <a href="/recipes/create" class="hover:text-gray-300 {$page.url.pathname === '/recipes/create' ? 'font-bold' : ''}">Create Recipe</a>
        <button on:click={() => auth.set({ user: null, token: '' })} class="hover:text-gray-300">Logout</button>
      {:else}
        <a href="/login" class="hover:text-gray-300 {$page.url.pathname === '/login' ? 'font-bold' : ''}">Login</a>
        <a href="/signup" class="hover:text-gray-300 {$page.url.pathname === '/signup' ? 'font-bold' : ''}">Signup</a>
      {/if}
      <ThemeToggle />
    </div>
  </div>
</nav>