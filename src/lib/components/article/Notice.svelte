<script lang="ts">
    import type { TypstComponentProps } from '#tyquire/svelte/types.js';

    let { children }: TypstComponentProps = $props();
</script>

<aside class="notice" role="note">
    {@render children()}
</aside>
