<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { auth } from '$lib/stores/auth';
  import { getRecipe, createRecipe, updateRecipe } from '$lib/api';
  import RecipeForm from '$lib/components/RecipeForm.svelte';
  import { goto } from '$app/navigation';

  let recipe: Partial<Recipe> = { Steps: [], Ingredients: [] };
  let error = '';

  onMount(async () => {
    if (!$auth.token) {
      goto('/login');
      return;
    }
    const id = $page.url.searchParams.get('id');
    if (id) {
      try {
        recipe = await getRecipe(Number(id), $auth.token);
      } catch (err) {
        error = 'Failed to load recipe';
      }
    }
  });

  async function handleSubmit(event: CustomEvent) {
    if (!$auth.token) return;
    const { recipe: formRecipe, images, featuredImage } = event.detail;
    try {
      const id = $page.url.searchParams.get('id');
      if (id) {
        await updateRecipe(Number(id), formRecipe, $auth.token);
      } else {
        await createRecipe(formRecipe, images, featuredImage, $auth.token);
      }
      goto('/recipes');
    } catch (err) {
      error = 'Failed to save recipe';
    }
  }
</script>

<div class="max-w-2xl mx-auto">
  <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
    {$page.url.searchParams.get('id') ? 'Edit Recipe' : 'Create Recipe'}
  </h1>
  {#if error}
    <p class="text-red-500 mb-4">{error}</p>
  {/if}
  <RecipeForm {recipe} on:submit={handleSubmit} />
</div>