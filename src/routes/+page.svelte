<script lang="ts">
  import { onMount } from 'svelte';
  import { recipes, auth } from '$lib/stores';
  import { getRecipes } from '$lib/api';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  import CategoryList from '$lib/components/CategoryList.svelte';

  onMount(async () => {
    if ($auth.token) {
      try {
        const data = await getRecipes($auth.token);
        recipes.set(data);
      } catch (error) {
        console.error('Failed to fetch recipes:', error);
      }
    }
  });
</script>

<div class="space-y-6">
  <h1 class="text-3xl font-bold text-gray-900 dark:text-white">Welcome to RecipeApp</h1>
  <CategoryList />
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {#each $recipes as recipe}
      <RecipeCard {recipe} />
    {/each}
  </div>
</div>