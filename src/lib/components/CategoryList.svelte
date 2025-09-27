<script lang="ts">
  import { categories } from '$lib/stores/categories';

  export let selectedCategoryID: number | null = null;
</script>

<div class="flex flex-wrap gap-2">
  {#each $categories as category}
    <a
      href="/categories/{category.ID}"
      class="px-4 py-2 rounded {category.ID === selectedCategoryID ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-white'} hover:bg-blue-400 hover:text-white"
    >
      {category.Name}
    </a>
  {/each}
</div>