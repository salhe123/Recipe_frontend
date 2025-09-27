<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { auth } from '$lib/stores/auth';
  import { getRecipe, deleteRecipe } from '$lib/api';
  import RecipeCard from '$lib/components/RecipeCard.svelte';
  import CommentSection from '$lib/components/CommentSection.svelte';
  import RatingStars from '$lib/components/RatingStars.svelte';
  import { goto } from '$app/navigation';

  let recipe: Recipe | null = null;
  let error = '';

  onMount(async () => {
    if (!$auth.token) {
      goto('/login');
      return;
    }
    try {
      const id = Number($page.params.id);
      recipe = await getRecipe(id, $auth.token);
    } catch (err) {
      error = 'Failed to load recipe';
    }
  });

  async function handleDelete() {
    if (!recipe || !$auth.token) return;
    try {
      await deleteRecipe(recipe.ID, $auth.token);
      goto('/recipes');
    } catch (err) {
      error = 'Failed to delete recipe';
    }
  }
</script>

{#if error}
  <p class="text-red-500">{error}</p>
{:else if recipe}
  <div class="space-y-6">
    <RecipeCard {recipe} />
    {#if $auth.user?.id === recipe.UserID}
      <div class="flex space-x-4">
        <a href="/recipes/create?id={recipe.ID}" class="text-blue-500 hover:underline">Edit</a>
        <button on:click={handleDelete} class="text-red-500 hover:text-red-700">Delete</button>
      </div>
    {/if}
    <h2 class="text-2xl font-bold text-gray-900 dark:text-white">Details</h2>
    <div class="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
      <h3 class="text-lg font-bold text-gray-900 dark:text-white">Steps</h3>
      {#each recipe.Steps as step}
        <p class="text-gray-700 dark:text-gray-300">{step.StepNumber}. {step.Description}</p>
      {/each}
      <h3 class="text-lg font-bold text-gray-900 dark:text-white mt-4">Ingredients</h3>
      {#each recipe.Ingredients as ingredient}
        <p class="text-gray-700 dark:text-gray-300">{ingredient.Name} - {ingredient.Quantity} {ingredient.Unit}</p>
      {/each}
    </div>
    <RatingStars rating={recipe.Ratings.reduce((sum, r) => sum + r.Score, 0) / (recipe.Ratings.length || 1)} recipeID={recipe.ID} />
    <CommentSection comments={recipe.Comments} recipeID={recipe.ID} />
  </div>
{:else}
  <p class="text-gray-700 dark:text-gray-300">Loading...</p>
{/if}