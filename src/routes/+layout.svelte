<script lang="ts">
  import Navbar from '$lib/components/Navbar.svelte';
  import { onMount } from 'svelte';
  import { categories, auth } from '$lib/stores';
  import { getCategories } from '$lib/api';

  onMount(async () => {
    if ($auth.token) {
      try {
        const cats = await getCategories($auth.token);
        categories.set(cats);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    }
  });
</script>

<div class="min-h-screen bg-gray-100 dark:bg-gray-900">
  <Navbar />
  <main class="container mx-auto p-4">
    <slot />
  </main>
</div>