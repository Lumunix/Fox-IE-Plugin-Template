<script lang="ts">
	/**
	 * HighlightCard — card center for `example` posts. FOX-IE renders the author
	 * header, tags, and engagement row around it; keep content within the
	 * reserved `cardMinHeight` and use Skeleton classes so the card matches the
	 * active theme.
	 */
	import type { PluginCardProps } from '@fox-ie/sdk';
	import { normalizeHeadline } from '../highlight';

	let { context }: PluginCardProps = $props();

	const headline = $derived(
		normalizeHeadline((context.payload as { headline?: unknown } | null)?.headline) ??
			'Highlight'
	);
</script>

<div class="rounded-lg border border-surface-300-700/70 bg-primary-500/10 p-4">
	<p class="m-0 text-xs font-semibold uppercase tracking-wide text-surface-700-300">Highlight</p>
	<p class="m-0 mt-1 text-xl font-bold leading-snug text-surface-950-50">{headline}</p>
</div>
