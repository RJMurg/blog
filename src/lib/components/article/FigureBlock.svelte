<script lang="ts">
    import type { TypstComponentProps } from '#tyquire/svelte/types.js';
    let { props, children, slots, renderNodes }: TypstComponentProps = $props();

    let dialog: HTMLDialogElement | undefined = $state();
    // Only rendered while open, so the image isn't in the page twice
    let enlarged = $state(false);

    function enlarge() {
        enlarged = true;
        dialog?.showModal();
    }
</script>

<figure id={props.id as string | undefined} class="figure-block">
    {#if props.zoomable}
        <button type="button" class="figure-zoom" aria-label="Enlarge image" onclick={enlarge}>
            {@render children()}
        </button>
        <!-- Esc closes the dialog natively; clicking anywhere on it closes it too. -->
        <dialog
            bind:this={dialog}
            class="figure-dialog"
            aria-label="Enlarged image"
            onclick={() => dialog?.close()}
            onclose={() => (enlarged = false)}
        >
            {#if enlarged}
                {@render children()}
            {/if}
        </dialog>
    {:else}
        <div class="figure-frame">
            {@render children()}
        </div>
    {/if}
    {#if slots.caption}
        <figcaption>
            {#if slots['caption-label']}
                <span class="caption-label">{@render renderNodes(slots['caption-label'])}</span>
            {/if}
            {@render renderNodes(slots.caption)}
        </figcaption>
    {/if}
</figure>
