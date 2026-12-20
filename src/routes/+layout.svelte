<script lang="ts">
	import type { Snippet } from 'svelte';
	import { PluginShell } from '@fox-ie/sdk/ui';

	let {
		data,
		children
	}: { data: { homeHref: string; mainAppUrl: string }; children: Snippet } = $props();
</script>

<PluginShell title="Highlights" brandHref={data.mainAppUrl} backHref={data.mainAppUrl}>
	{#snippet nav()}
		<a class="btn btn-sm preset-tonal" href={data.homeHref}>Highlights</a>
	{/snippet}
	{@render children()}
</PluginShell>
