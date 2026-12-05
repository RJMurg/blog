import type { ResolvedPathname } from '$app/types';

import { siteUrl } from '#lib/config.js';
import { truncate } from '#lib/utils.js';

// `path` must come from `resolve()`, which already includes the base path.
export function getSiteUrl(path: ResolvedPathname): string {
    return siteUrl ? new URL(path, `${siteUrl.replace(/\/+$/, '')}/`).toString() : path;
}

// A per-page header image from Raster, used when `socialImageUrl` isn't set.
export function getRasterUrl(title: string, description: string): string {
    const params = new URLSearchParams({
        title: truncate(title, 15),
        subtitle: `${truncate(description, 40)}\nA blog post by RJM`
    });
    return `https://api.murga.cloud/raster/header?${params.toString().replaceAll('+', '%20')}&format=og`;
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
