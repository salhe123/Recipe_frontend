<script lang="ts">
  import type { Recipe } from '$lib/api';
  import { auth } from '$lib/stores/auth';

  export let recipe: Recipe;

  async function handleLike() {
    if (!$auth.token) return;
    await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${recipe.ID}/like`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${$auth.token}` },
    });
  }

  async function handleBookmark() {
    if (!$auth.token) return;
    await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${recipe.ID}/bookmark`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${$auth.token}` },
    });
  }
</script>

<div class="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
  <img src={recipe.Images.find(img => img.IsFeatured)?.URL || '/placeholder.jpg'} alt={recipe.Title} class="w-full h-48 object-cover" />
  <div class="p-4">
    <h2 class="text-xl font-bold text-gray-900 dark:text-white">{recipe.Title}</h2>
    <p class="text-gray-600 dark:text-gray-300">{recipe.Description}</p>
    <p class="text-sm text-gray-500 dark:text-gray-400">Prep Time: {recipe.PrepTime} min</p>
    <p class="text-sm text-gray-500 dark:text-gray-400">Category: {recipe.Category.Name}</p>
    <div class="mt-4 flex space-x-2">
      <a href="/recipes/{recipe.ID}" class="text-blue-500 hover:underline">View Details</a>
      {#if $auth.user}
        <button on:click={handleLike} class="text-red-500 hover:text-red-700">Like</button>
        <button on:click={handleBookmark} class="text-yellow-500 hover:text-yellow-700">Bookmark</button>
      {/if}
    </div>
  </div>
</div>