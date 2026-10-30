import type { CheerioAPI } from 'cheerio';

/**
 * Open absolute `http(s)` links in a new tab. Relative links (other posts) and
 * other schemes (`mailto:`) are left alone. `noopener` stops the new page from
 * reaching back through `window.opener`.
 */
export function externalLinks(): (doc: CheerioAPI) => void {
    return ($) => {
        $('a[href]').each((_, el) => {
            const link = $(el);
            if (!/^https?:\/\//i.test(link.attr('href') ?? '')) return;

            link.attr('target', '_blank');
            link.attr('rel', 'noopener noreferrer');
        });
    };
}
