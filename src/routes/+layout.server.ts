import type { ServerLoad } from '@sveltejs/kit';
import { pluginSurfaceContext } from '@fox-ie/sdk';
import { examplePlugin } from '@your-scope/foxie-plugin-example/plugin';

/**
 * Routes are synced into the FOX-IE host under `src/routes/example/`, so they
 * import plugin modules through the package name instead of relative paths.
 */
export const load: ServerLoad = async ({ url }) => {
	const surface = pluginSurfaceContext(examplePlugin, url.hostname);
	return {
		homeHref: surface.homeHref,
		mainAppUrl: surface.mainAppUrl
	};
};
