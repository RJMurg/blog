import { resolve } from '$app/paths';

import { getPosts } from '#lib/posts.js';
import { escapeXml, getSiteUrl } from '#lib/seo.js';

export const prerender = true;

export function GET() {
    const paths = [
        resolve('/'),
        resolve('/about'),
        resolve('/posts'),
        resolve('/tags'),
        ...getPosts().map((post) => post.href)
    ];
    const urls = paths
        .map((path) => `  <url>\n    <loc>${escapeXml(getSiteUrl(path))}</loc>\n  </url>`)
        .join('\n');

    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
            `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
            `${urls}\n` +
            `</urlset>\n`,
        {
            headers: {
                'Content-Type': 'application/xml; charset=utf-8'
            }
        }
    );
}
