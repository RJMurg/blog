import type { ResolvedPathname } from '$app/types';

import { siteUrl } from '#lib/config.js';

// `path` must come from `resolve()`, which already includes the base path.
export function getSiteUrl(path: ResolvedPathname): string {
    return siteUrl ? new URL(path, `${siteUrl.replace(/\/+$/, '')}/`).toString() : path;
}

export function escapeXml(value: string): string {
    return value.replace(
        /[<>&'"]/g,
        (character) =>
            ({
                "'": '&apos;',
                '"': '&quot;',
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;'
            })[character] ?? character
    );
}
