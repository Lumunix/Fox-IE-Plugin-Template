import { definePlugin, pluginEnabledEnvKey } from '@fox-ie/sdk';

/**
 * Client-safe manifest. Loaded on every request in the browser and on the
 * server, so it must not import server modules.
 *
 * Rename checklist: `id`, `routePrefix`, and the env toggle all derive from
 * the plugin id (see README).
 */
export const examplePlugin = definePlugin({
	id: 'example',
	sdkVersion: '0.1.0',
	enabledEnv: pluginEnabledEnvKey('example'),
	routePrefix: '/example',
	usesAppShell: false,
	requiresAccessGrant: false,
	cardMinHeight: { feed: 96, focus: 120 },
	composerActions: [
		{ id: 'highlight', label: 'Highlight', description: 'Add a large headline to the post' }
	]
});
