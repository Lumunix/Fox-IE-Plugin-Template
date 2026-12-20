<script lang="ts">
	/**
	 * HighlightComposerForm — rendered by the FOX-IE post composer after the
	 * author picks **Highlight** from the Content menu. Reports its value with
	 * `onChange`; FOX-IE sends it to `onComposerSubmit` as untrusted input.
	 */
	import type { PluginComposerFormProps } from '@fox-ie/sdk';
	import { HIGHLIGHT_HEADLINE_MAX } from '../highlight';

	let { actionId, value, onChange, disabled }: PluginComposerFormProps = $props();

	const headline = $derived(
		typeof (value as { headline?: unknown } | null)?.headline === 'string'
			? (value as { headline: string }).headline
			: ''
	);
	const inputId = $derived(`example-${actionId}-headline`);
	const counterId = $derived(`${inputId}-count`);
</script>

<label class="label" for={inputId}>
	<span class="label-text text-sm font-medium text-surface-900-50">Headline</span>
</label>
<input
	id={inputId}
	class="input mt-1"
	type="text"
	maxlength={HIGHLIGHT_HEADLINE_MAX}
	value={headline}
	{disabled}
	aria-describedby={counterId}
	oninput={(event) => onChange({ headline: event.currentTarget.value })}
/>
<p id={counterId} class="m-0 mt-1 text-xs text-surface-600-400">
	{headline.length}/{HIGHLIGHT_HEADLINE_MAX} characters
</p>
