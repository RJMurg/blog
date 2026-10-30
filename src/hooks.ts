import type { Reroute } from '@sveltejs/kit/hooks';

// There is no home page: `/` is the posts list. In production nginx redirects
// `/` to `/posts`; this covers `vite dev` and any client-side visit to `/`.
// Nothing links to `/`, so prerendering never writes a root index.html.
export const reroute: Reroute = ({ url }) => {
    if (url.pathname === '/') return '/posts';
};
