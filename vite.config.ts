import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

import tyquire, {
    defaultHtmlTransforms,
    externalLinks,
    shikiHighlight
} from './plugins/tyquire/src/index.ts';

export default defineConfig({
    plugins: [
        tyquire({
            fontPaths: process.env.TYPST_FONT_PATH ? [process.env.TYPST_FONT_PATH] : [],
            htmlTransforms: [...defaultHtmlTransforms, externalLinks()],
            transforms: [
                shikiHighlight({
                    theme: { light: 'min-light', dark: 'everforest-dark' }
                })
            ]
        }),
        tailwindcss(),
        sveltekit({
            compilerOptions: {
                // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
                runes: ({ filename }) =>
                    filename.split(/[/\\]/).includes('node_modules') ? undefined : true
            },
            adapter: adapter({
                fallback: '404.html'
            }),
            paths: {
                base: process.argv.includes('dev')
                    ? ''
                    : (process.env.BASE_PATH as '' | `/${string}` | undefined),
                // Absolute URLs from `resolve()` let SEO, RSS and sitemap build full site URLs.
                relative: false
            }
        })
    ]
});
