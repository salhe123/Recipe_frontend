<script lang="ts">
  import { auth } from '$lib/stores/auth';

  export let rating: number = 0;
  export let recipeID: number;
  let userRating = 0;

  async function submitRating() {
    if (!$auth.token || userRating === 0) return;
    await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${recipeID}/rating`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${$auth.token}`,
      },
      body: JSON.stringify({ score: userRating }),
    });
  }
</script>

<div class="flex items-center space-x-2">
  <div class="flex">
    {#each Array(5) as _, i}
      <button
        on:click={() => (userRating = i + 1)}
        class="text-yellow-400 hover:text-yellow-500"
      >
        <svg
          class="w-6 h-6"
          fill={i < (userRating || rating) ? 'currentColor' : 'none'}
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l2.286 7.03h7.387c.969 0 1.371 1.24.588 1.81l-5.984 4.347 2.286 7.03c.3.921-.755 1.688-1.54 1.118l-5.984-4.347-5.984 4.347c-.784.57-1.838-.197-1.54-1.118l2.286-7.03-5.984-4.347c-.784-.57-.381-1.81.588-1.81h7.387l2.286-7.03z"
          />
        </svg>
      </button>
    {/each}
  </div>
  {#if $auth.user}
    <button
      on:click={submitRating}
      class="text-blue-500 hover:text-blue-700"
      disabled={userRating === 0}
    >
      Rate
    </button>
  {/if}
</div>