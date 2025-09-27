<script lang="ts">
  import type { Recipe, Step, Ingredient } from '$lib/api';
  import { auth } from '$lib/stores/auth';
  import ImageUpload from './ImageUpload.svelte';
  import { createEventDispatcher } from 'svelte';
  import { categories } from '$lib/stores/categories';

  export let recipe: Partial<Recipe> = { Steps: [], Ingredients: [] };
  let images: File[] = [];
  let featuredImage: string = '';

  const dispatch = createEventDispatcher();

  function addStep() {
    recipe.Steps = [...(recipe.Steps || []), { StepNumber: (recipe.Steps?.length || 0) + 1, Description: '' }];
  }

  function addIngredient() {
    recipe.Ingredients = [...(recipe.Ingredients || []), { Name: '', Quantity: '', Unit: '' }];
  }

  function handleSubmit() {
    dispatch('submit', { recipe, images, featuredImage });
  }
</script>

<form on:submit|preventDefault={handleSubmit} class="space-y-4">
  <div>
    <label for="title" class="block text-gray-700 dark:text-gray-300">Title</label>
    <input
      id="title"
      type="text"
      bind:value={recipe.Title}
      class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      required
    />
  </div>
  <div>
    <label for="description" class="block text-gray-700 dark:text-gray-300">Description</label>
    <textarea
      id="description"
      bind:value={recipe.Description}
      class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
    ></textarea>
  </div>
  <div>
    <label for="prepTime" class="block text-gray-700 dark:text-gray-300">Prep Time (min)</label>
    <input
      id="prepTime"
      type="number"
      bind:value={recipe.PrepTime}
      class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      required
    />
  </div>
  <div>
    <label for="category" class="block text-gray-700 dark:text-gray-300">Category</label>
    <select
      id="category"
      bind:value={recipe.CategoryID}
      class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      required
    >
      {#each $categories as category}
        <option value={category.ID}>{category.Name}</option>
      {/each}
    </select>
  </div>
  <div>
    <label class="block text-gray-700 dark:text-gray-300">Steps</label>
    {#each recipe.Steps || [] as step, i}
      <div class="flex space-x-2 mb-2">
        <input
          type="text"
          bind:value={step.Description}
          placeholder="Step {i + 1}"
          class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
          required
        />
        <button
          type="button"
          on:click={() => (recipe.Steps = recipe.Steps?.filter((_, index) => index !== i))}
          class="text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>
    {/each}
    <button type="button" on:click={addStep} class="text-blue-500 hover:text-blue-700">Add Step</button>
  </div>
  <div>
    <label class="block text-gray-700 dark:text-gray-300">Ingredients</label>
    {#each recipe.Ingredients || [] as ingredient, i}
      <div class="flex space-x-2 mb-2">
        <input
          type="text"
          bind:value={ingredient.Name}
          placeholder="Name"
          class="w-1/3 p-2 border rounded dark:bg-gray-700 dark:text-white"
          required
        />
        <input
          type="text"
          bind:value={ingredient.Quantity}
          placeholder="Quantity"
          class="w-1/3 p-2 border rounded dark:bg-gray-700 dark:text-white"
        />
        <input
          type="text"
          bind:value={ingredient.Unit}
          placeholder="Unit"
          class="w-1/3 p-2 border rounded dark:bg-gray-700 dark:text-white"
        />
        <button
          type="button"
          on:click={() => (recipe.Ingredients = recipe.Ingredients?.filter((_, index) => index !== i))}
          class="text-red-500 hover:text-red-700"
        >
          Remove
        </button>
      </div>
    {/each}
    <button type="button" on:click={addIngredient} class="text-blue-500 hover:text-blue-700">Add Ingredient</button>
  </div>
  <ImageUpload bind:images bind:featuredImage />
  <button type="submit" class="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">Submit</button>
</form>