<script lang="ts">
    import * as config from '#lib/config.js';
    import { externalLink } from '#lib/utils.js';
</script>

<!-- Site footer: renders copyright and platform links. -->
<footer
    class="
    container mx-auto
    px-6 py-20
    max-w-(--page-width)
    border-t border-border
    "
>
    <div class="flex flex-col items-center gap-2 text-center font-monospace">
        <span class="text-xs text-faint-foreground uppercase tracking-widest">
            {config.name} &copy; {config.year} |
            <a href={config.repositoryUrl} {...externalLink(config.repositoryUrl)}>Source</a>
        </span>
        <nav
            class="
            flex gap-3
            justify-center
            flex-wrap
            uppercase
            text-foreground
            tracking-widest
            text-xs"
        >
            {#each config.socials as social (social.name)}
                <a
                    class="hover-link"
                    rel="external"
                    href={social.href}
                    {...externalLink(social.href)}>{social.name}</a
                >
            {/each}
        </nav>
        <span class="text-xs text-faint-foreground uppercase tracking-widest">
            Derived from Zhe Ning's <a
                {...externalLink('https://github.com/chinzhening/tyquire-template')}
                href="https://github.com/chinzhening/tyquire-template"
                rel="external">Typst & SvelteKit</a
            > blog template
        </span>
    </div>
</footer>
