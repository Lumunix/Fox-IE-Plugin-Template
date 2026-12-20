/** Client-safe Highlight rules shared by the composer form, card, and server hook. */

export const HIGHLIGHT_HEADLINE_MAX = 80;

export type HighlightFormValue = { headline: string };
export type HighlightCardPayload = { headline: string };

/** Collapses whitespace; returns null when empty or longer than the limit. */
export function normalizeHeadline(raw: unknown): string | null {
	if (typeof raw !== 'string') return null;
	const headline = raw.replace(/\s+/g, ' ').trim();
	if (!headline || headline.length > HIGHLIGHT_HEADLINE_MAX) return null;
	return headline;
}

/** Reads the untrusted composer value submitted by the post composer. */
export function parseHighlightFormValue(data: unknown): string | null {
	if (!data || typeof data !== 'object') return null;
	return normalizeHeadline((data as Record<string, unknown>).headline);
}

/** Plain-text summary FOX-IE shows in moderation, search, notifications, and when the plugin is off. */
export function highlightFallbackText(headline: string): string {
	return `Highlight: ${headline}`;
}
