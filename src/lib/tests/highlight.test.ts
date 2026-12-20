import { describe, expect, it } from 'vitest';
import {
	HIGHLIGHT_HEADLINE_MAX,
	highlightFallbackText,
	normalizeHeadline,
	parseHighlightFormValue
} from '../highlight';

describe('highlight rules', () => {
	it('[TST-EXAMPLE-HIGHLIGHT-001] normalizes whitespace and enforces the length limit', () => {
		expect(normalizeHeadline('  Big   news  ')).toBe('Big news');
		expect(normalizeHeadline('')).toBeNull();
		expect(normalizeHeadline('x'.repeat(HIGHLIGHT_HEADLINE_MAX + 1))).toBeNull();
		expect(normalizeHeadline(42)).toBeNull();
	});

	it('[TST-EXAMPLE-HIGHLIGHT-002] parses untrusted composer values and builds fallback text', () => {
		expect(parseHighlightFormValue({ headline: 'Launch day' })).toBe('Launch day');
		expect(parseHighlightFormValue('Launch day')).toBeNull();
		expect(parseHighlightFormValue(null)).toBeNull();
		expect(highlightFallbackText('Launch day')).toBe('Highlight: Launch day');
	});
});
