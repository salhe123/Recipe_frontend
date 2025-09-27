<script lang="ts">
  import { onMount } from 'svelte';
  import { recipes, auth } from '$lib/stores';
  import { searchRecipes } from '$lib/api';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  import CategoryList from '$lib/components/CategoryList.svelte';

  let title = '';
  let ingredient = '';
  let prepTime = '';

  async function handleSearch() {
    if (!$auth.token) return;
    try {
      const data = await searchRecipes(title, ingredient, prepTime, $auth.token);
      recipes.set(data);
    } catch (error) {
      console.error('Failed to search recipes:', error);
    }
  }
</script>

<div class="space-y-6">
  <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Recipes</h1>
  <CategoryList />
  <form on:submit|preventDefault={handleSearch} class="space-y-4">
    <div class="flex flex-col md:flex-row gap-4">
      <input
        type="text"
        bind:value={title}
        placeholder="Search by title..."
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />
      <input
        type="text"
        bind:value={ingredient}
        placeholder="Search by ingredient..."
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />
      <input
        type="number"
        bind:value={prepTime}
        placeholder="Max prep time (min)"
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      />
    </div>
    <button type="submit" class="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
      Search
    </button>
  </form>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {#each $recipes as recipe}
      <RecipeCard {recipe} />
    {/each}
  </div>
</div>