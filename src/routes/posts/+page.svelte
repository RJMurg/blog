<script lang="ts">
    import { resolve } from '$app/paths';
    import { formatDate } from '#lib/utils.js';
    import Seo from '#lib/components/Seo.svelte';
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>

<Seo title="Posts" path={resolve('/posts')} />

<main id="main" class="posts-page">
    <section class="posts-content">
        <header class="posts-header">
            <h1>Posts</h1>
            <p>Notes on software, management, and volunteering.</p>
        </header>
        <table class="post-table">
            <tbody>
                {#each data.posts as post (post.slug)}
                    <tr>
                        <td
                            ><time datetime={post.publish_date}
                                >{formatDate(post.publish_date)}</time
                            ></td
                        >
                        <td>
                            <!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- post.href is resolved in posts.ts -->
                            <a href={post.href}>{post.title}</a>
                        </td>
                    </tr>
                {/each}
            </tbody>
        </table>
    </section>
</main>

<style>
    .posts-page {
        min-height: 100vh;
        background: var(--background);
    }

    .posts-content {
        max-width: var(--page-width);
        margin-inline: auto;
        padding: 2rem 1.5rem 5rem;
    }

    .posts-header {
        padding-bottom: 1.5rem;
        font-size: 1rem;
        font-weight: 500;
        font-family: var(--font-sans);
    }

    h1 {
        color: var(--text-1);
        font-size: 0.875rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        line-height: 1.25;
        text-transform: uppercase;
    }

    .posts-header p {
        margin-top: 0.75rem;
        color: var(--text-2);
    }

    .post-table {
        width: 100%;
        margin-top: 1.5rem;
        font-size: 1rem;
        border-collapse: collapse;
        font-family: var(--font-sans);
    }

    .post-table td {
        padding: 0.75rem 0;
        text-align: left;
        font-weight: 500;
    }

    .post-table td:first-child {
        width: 7rem;
        color: var(--text-2);
        font-weight: 400;
        font-size: 0.9rem;
    }
</style>
