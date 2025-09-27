<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { recipes, auth } from '$lib/stores';
  import { getRecipesByUser } from '$lib/api';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  import { goto } from '$app/navigation';

  let error = '';
  let username = '';

  onMount(async () => {
    if (!$auth.token) {
      goto('/login');
      return;
    }
    try {
      const id = Number($page.params.id);
      const data = await getRecipesByUser(id, $auth.token);
      recipes.set(data);
      username = $auth.user?.id === id ? $auth.user.username : `User ${id}`;
    } catch (err) {
      error = 'Failed to load profile';
    }
  });
</script>

<div class="space-y-6">
  <h1 class="text-3xl font-bold text-gray-900 dark:text-white">{username}'s Recipes</h1>
  {#if error}
    <p class="text-red-500">{error}</p>
  {/if}
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {#each $recipes as recipe}
      <RecipeCard {recipe} />
    {/each}
  </div>
</div>