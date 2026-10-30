<script lang="ts">
    import '#lib/css/app.css';
    import Header from '#lib/components/Header.svelte';
    import Footer from '#lib/components/Footer.svelte';

    let { children } = $props();
</script>

<svelte:head>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
    <link
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap"
        rel="stylesheet"
    />

    <!-- Rybbit analytics, in builds with NODE_ENV=production only. Vite
         inlines `PROD`, so dev and other modes don't ship the tag at all. -->
    {#if import.meta.env.PROD}
        <script
            src="https://census.rjm.ie/api/script.js"
            data-site-id="2dd919fd1ce0"
            defer
        ></script>
    {/if}
</svelte:head>

<div>
    <a class="skip-link" href="#main">Skip to content</a>
    <Header />
    {@render children()}
    <Footer />
</div>

<style>
    /* Fixed, not absolute: an absolutely positioned link sits at the document
       top and would open off-screen when focused part-way down a post. */
    .skip-link {
        position: fixed;
        top: -4rem;
        left: 0.5rem;
        z-index: 50;
        padding: 0.5rem 1rem;
        border: 1px solid var(--border);
        background: var(--surface-1);
        color: var(--text-1);
        font-family: var(--font-monospace);
        font-size: 0.8rem;
        letter-spacing: 0.05rem;
        text-transform: uppercase;
        transition: top 0.2s ease;
    }

    .skip-link:focus {
        top: 0.5rem;
    }

    @media (prefers-reduced-motion: reduce) {
        .skip-link {
            transition: none;
        }
    }
</style>
