<script lang="ts">
  import type { Comment } from '$lib/api';
  import { auth } from '$lib/stores/auth';

  export let comments: Comment[] = [];
  export let recipeID: number;
  let newComment = '';

  async function submitComment() {
    if (!$auth.token || !newComment) return;
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/recipes/${recipeID}/comment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${$auth.token}`,
      },
      body: JSON.stringify({ content: newComment }),
    });
    if (response.ok) {
      comments = [...comments, { Content: newComment, UserID: $auth.user!.id, RecipeID: recipeID }];
      newComment = '';
    }
  }
</script>

<div class="space-y-4">
  <h3 class="text-lg font-bold text-gray-900 dark:text-white">Comments</h3>
  {#each comments as comment}
    <div class="bg-gray-100 dark:bg-gray-700 p-2 rounded">
      <p class="text-gray-800 dark:text-gray-200">{comment.Content}</p>
      <p class="text-sm text-gray-500 dark:text-gray-400">By User {comment.UserID}</p>
    </div>
  {/each}
  {#if $auth.user}
    <div>
      <textarea
        bind:value={newComment}
        placeholder="Add a comment..."
        class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
      ></textarea>
      <button
        on:click={submitComment}
        class="mt-2 bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
      >
        Post Comment
      </button>
    </div>
  {/if}
</div>