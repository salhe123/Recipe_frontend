<script lang="ts">
  export let images: File[] = [];
  export let featuredImage: string = '';

  function handleFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      images = Array.from(input.files);
      if (images.length > 0 && !featuredImage) {
        featuredImage = images[0].name;
      }
    }
  }

  function setFeatured(name: string) {
    featuredImage = name;
  }
</script>

<div class="space-y-2">
  <!-- svelte-ignore a11y_label_has_associated_control -->
  <label class="block text-gray-700 dark:text-gray-300">Upload Images</label>
  <input
    type="file"
    multiple
    accept="image/*"
    on:change={handleFileChange}
    class="w-full p-2 border rounded dark:bg-gray-700 dark:text-white"
  />
  {#if images.length > 0}
    <div class="flex flex-wrap gap-2">
      {#each images as image}
        <div class="relative">
          <img src={URL.createObjectURL(image)} alt={image.name} class="w-24 h-24 object-cover rounded" />
          <input
            type="radio"
            name="featured"
            value={image.name}
            checked={featuredImage === image.name}
            on:change={() => setFeatured(image.name)}
            class="absolute top-2 left-2"
          />
        </div>
      {/each}
    </div>
    <p class="text-sm text-gray-500 dark:text-gray-400">Select one image as featured</p>
  {/if}
</div>