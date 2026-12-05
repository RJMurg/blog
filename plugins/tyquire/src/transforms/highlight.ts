import { bundledLanguages, createHighlighter, type Highlighter } from 'shiki';
import type { AstTransform, TypstNode } from '../types.ts';
import { SUPPORTED_LANGS } from '../constants.ts';

export interface ShikiHighlightOptions {
    langs?: readonly string[];
    theme?: string | { light: string; dark: string };
}

function walk(
    nodes: TypstNode[],
    highlighter: Highlighter,
    theme: string | { light: string; dark: string },
    warn: (message: string) => void
): void {
    for (const node of nodes) {
        if (node.kind === 'code') {
            // Loaded languages include aliases such as `ts` and `sh`.
            const supported = highlighter.getLoadedLanguages().includes(node.lang);
            const highlightLang = supported ? node.lang : 'plaintext';

            if (!supported && node.lang !== 'plaintext') {
                warn(
                    `tyquire: unsupported code language "${node.lang}", falling back to plaintext`
                );
            }

            node.highlighted = highlighter.codeToHtml(node.source, {
                lang: highlightLang,
                ...(typeof theme === 'string' ? { theme } : { themes: theme }),
                transformers: [
                    {
                        pre(hast) {
                            // Shiki sets this as the raw HTML attribute name
                            // `tabindex`, not hast's usual camelCase `tabIndex` --
                            // confirmed by inspecting hast.properties directly.
                            delete hast.properties.tabindex;
                        }
                    }
                ]
            });
            continue;
        }

        if (node.kind === 'element') {
            walk(node.children, highlighter, theme, warn);
            continue;
        }

        if (node.kind === 'component') {
            walk(node.children, highlighter, theme, warn);
            if (node.slots) {
                for (const slot of Object.values(node.slots)) {
                    walk(slot, highlighter, theme, warn);
                }
            }
        }
    }
}

function collectLangs(nodes: TypstNode[], out = new Set<string>()): Set<string> {
    for (const node of nodes) {
        if (node.kind === 'code') {
            out.add(node.lang);
        } else if (node.kind === 'element') {
            collectLangs(node.children, out);
        } else if (node.kind === 'component') {
            collectLangs(node.children, out);
            for (const slot of Object.values(node.slots ?? {})) collectLangs(slot, out);
        }
    }
    return out;
}

export function shikiHighlight(opts: ShikiHighlightOptions = {}): AstTransform {
    const langs = opts.langs ?? SUPPORTED_LANGS;
    const theme = opts.theme ?? { light: 'github-light', dark: 'github-dark' };
    let highlighter: Highlighter | undefined;

    const transform: AstTransform = async (doc, warn) => {
        highlighter ??= await createHighlighter({
            themes: typeof theme === 'string' ? [theme] : [theme.light, theme.dark],
            langs: [...langs]
        });
        // `langs` is only preloaded; any other language Shiki bundles is
        // loaded the first time a post uses it.
        const loaded = highlighter.getLoadedLanguages();
        const missing = [...collectLangs(doc.children)].filter(
            (lang) => !loaded.includes(lang) && lang in bundledLanguages
        );
        if (missing.length > 0) {
            await highlighter.loadLanguage(...(missing as (keyof typeof bundledLanguages)[]));
        }
        walk(doc.children, highlighter, theme, warn);
    };

    transform.dispose = () => {
        highlighter?.dispose();
        highlighter = undefined;
    };

    return transform;
}
