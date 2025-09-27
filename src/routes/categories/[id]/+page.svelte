<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { recipes, auth } from '$lib/stores';
  import { getRecipesByCategory } from '$lib/api';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  import CategoryList from '$lib/components/CategoryList.svelte';

  let error = '';

  onMount(async () => {
    if (!$auth.token) {
      goto('/login');
      return;
    }
    try {
      const id = Number($page.params.id);
      const data = await getRecipesByCategory(id, $auth.token);
      recipes.set(data);
    } catch (err) {
      error = 'Failed to load recipes';
    }
  });
</script>

<div class="space-y-6">
  <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Category Recipes</h1>
  {#if error}
    <p class="text-red-500">{error}</p>
  {/if}
  <CategoryList selectedCategoryID={Number($page.params.id)} />
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {#each $recipes as recipe}
      <RecipeCard {recipe} />
    {/each}
  </div>
</div>