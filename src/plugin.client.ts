import { definePluginClient } from '@fox-ie/sdk';
import HighlightCard from './lib/components/HighlightCard.svelte';
import HighlightComposerForm from './lib/components/HighlightComposerForm.svelte';

/**
 * Client extension, lazy-loaded by FOX-IE as its own chunk. Must not import
 * server modules (`@fox-ie/sdk/server`, `plugin.server`, `$env/*\/private`).
 */
export const examplePluginClient = definePluginClient({
	card: HighlightCard,
	composerForm: HighlightComposerForm
});
