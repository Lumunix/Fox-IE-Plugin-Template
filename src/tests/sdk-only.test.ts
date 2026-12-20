import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { FOXIE_SDK_VERSION, isSdkVersionCompatible } from '@fox-ie/sdk';
import { checkManifestSdkVersion, findNonSdkImports, scanPluginRisks } from '@fox-ie/sdk/check';
import { examplePlugin } from '../plugin';

const packageDir = fileURLToPath(new URL('../..', import.meta.url));

describe('plugin boundaries', () => {
	it('[TST-EXAMPLE-SDK-001] imports no FOX-IE package other than @fox-ie/sdk', () => {
		expect(findNonSdkImports({ packageDir })).toEqual([]);
	});

	it('[TST-EXAMPLE-SDK-002] declares a compatible sdkVersion and justifies every risk', () => {
		expect(isSdkVersionCompatible(examplePlugin.sdkVersion, FOXIE_SDK_VERSION)).toBe(true);
		expect(checkManifestSdkVersion({ packageDir })).toBeNull();
		expect(
			scanPluginRisks({ packageDir, id: examplePlugin.id }).filter((finding) => !finding.allowed)
		).toEqual([]);
	});
});
