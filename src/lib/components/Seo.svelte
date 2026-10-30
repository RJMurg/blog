<script lang="ts">
    import type { ResolvedPathname } from '$app/types';
    import {
        description as siteDescription,
        siteUrl,
        socialImageUrl,
        title as siteTitle
    } from '#lib/config.js';
    import { getRasterUrl, getSiteUrl } from '#lib/seo.js';

    interface Props {
        title: string;
        description?: string;
        path: ResolvedPathname;
        type?: 'article' | 'website';
        publishedAt?: string;
    }

    let {
        title,
        description = siteDescription,
        path,
        type = 'website',
        publishedAt
    }: Props = $props();

    const pageTitle = $derived(title === siteTitle ? siteTitle : `${title} | ${siteTitle}`);
    const canonicalUrl = $derived(siteUrl ? getSiteUrl(path) : undefined);
    const imageUrl = $derived(socialImageUrl || getRasterUrl(title, description));
</script>

<svelte:head>
    <title>{pageTitle}</title>
    <meta name="description" content={description} />
    {#if canonicalUrl}
        <link rel="canonical" href={canonicalUrl} />
    {/if}
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content={type} />
    {#if canonicalUrl}
        <meta property="og:url" content={canonicalUrl} />
    {/if}
    <meta property="og:image" content={imageUrl} />
    <meta property="og:image:alt" content={pageTitle} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={pageTitle} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={imageUrl} />
    <meta name="twitter:image:alt" content={pageTitle} />
    {#if type === 'article' && publishedAt}
        <meta property="article:published_time" content={publishedAt} />
    {/if}
</svelte:head>
