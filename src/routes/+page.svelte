<script lang="ts">
	type Highlight = { postId: string; headline: string; createdAt: string };

	let { data }: { data: { highlights: Highlight[] } } = $props();
</script>

<section class="space-y-4" aria-labelledby="highlights-heading">
	<h1 id="highlights-heading" class="h3">Recent highlights</h1>
	{#if data.highlights.length === 0}
		<p class="text-surface-600-400">
			No highlights yet. Choose <strong>Highlight</strong> under Content in the post composer to add one.
		</p>
	{:else}
		<ul class="space-y-2">
			{#each data.highlights as item (item.postId)}
				<li class="card preset-outlined p-4">
					<a class="anchor text-lg font-semibold" href={`/p/${item.postId}`}>{item.headline}</a>
				</li>
			{/each}
		</ul>
	{/if}
</section>
