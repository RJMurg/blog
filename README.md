![](https://api.murga.cloud/raster/header?title=BLOG&subtitle=My%20blog,%20made%20in%20Typst%20and%20SvelteKit%0ABuilt%20on%20the%20Tyquire%20template)

# Blog

My personal blog, powered by [typst](https://github.com/typst/typst) and [SvelteKit](https://svelte.dev/docs/kit).
This was formed from the [Tyquire template](https://github.com/chinzhening/tyquire-template), a huge thanks to its author for making this.

## Features

- **Tags**: Categorise posts with tags, and filter them on the tags page.
- **Link Preview**: Open Graph and Twitter cards on every page, with a per-page header image from Raster.
- **SEO**: Canonical URLs, a sitemap and an RSS feed.
- **Analytics**: [Rybbit](https://rybbit.com/), loaded in production builds only.
- **Light & Dark Themes**: Following the [PrimaryStyle brand](https://rjm.ie/brand), in Montserrat and JetBrains Mono.

Typst-specific features:

- Posts are written in Typst and compiled to HTML at build time by Tyquire, the Vite plugin in [`plugins/tyquire`](./plugins/tyquire/).
- Typst elements can be rendered as Svelte components, such as figures with click-to-enlarge images, callouts and notices.
- Syntax highlighting with Shiki, and MathML maths.

## Commands

All commands are run from the root of the project, from a terminal. You will need Node.js 22 or newer, and [Typst](https://typst.app/open-source/) 0.15.0 or newer on your `PATH`.

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Installs dependencies                        |
| `npm run dev`     | Starts local dev server at `localhost:5173`  |
| `npm run build`   | Build your production site to `./build/`     |
| `npm run preview` | Preview your build locally, before deploying |
| `npm run check`   | Type-check the site and the Tyquire plugin   |
| `npm run lint`    | Check formatting and lint rules              |
| `npm run format`  | Format project files                         |

## Editor Setup

Install the suggested extensions:

- `myriad-dreamin.tinymist`, for writing blog posts in typst.
- `svelte.svelte-vscode`, for developing Svelte components.

## Writing

Create a new blog post in [`src/lib/content`](./src/lib/content/). The file name becomes the post's URL, so `my-post.typ` is served at `/posts/my-post`.

```typ
#import "blog/lib.typ": *
#import "blog/theme.typ": *

#show: theme
#show: article.with(
  title: "Title of the blog post",
  desc: [This is a test post.],
  published: true,
  publish_date: datetime(year: 2026, month: 10, day: 30),
  tags: ("Programming",),
)
```

Tags are plain strings. A post with one tag still needs the trailing comma, so Typst reads it as an array.

Images go in [`src/lib/content/media`](./src/lib/content/media/) and are referenced relative to the content folder:

```typ
#figure(
  image("media/my-post/screenshot.png"),
  caption: "A screenshot",
)
```

For a note about the post itself, such as which series it belongs to, use the yellow notice box:

```typ
#notice[This post is the first in a series about Systems Administration.]
```

## Deploying

The site is built into an [nginx](./nginx.conf) container by the [Dockerfile](./Dockerfile), and served on port `8080`.

1. Pushing to `main` runs the [Forgejo workflow](.forgejo/workflows/build.yml), which builds the image and pushes it to Zot.
    - It needs the `ZOT_REGISTRY`, `ZOT_USER` and `ZOT_PASSWORD` secrets for the registry, and `COSIGN_PRIVATE_KEY` and `COSIGN_PASSWORD` for signing.
1. The image is signed by digest with cosign, and scanned with Trivy. The results are in the job summary.
1. Check the signature against [`deploy/cosign.pub`](./deploy/cosign.pub) before running it:

```sh
cosign verify --key deploy/cosign.pub --insecure-ignore-tlog <registry>/rjmurg/blog@<digest>
```

To serve the site below a path rather than at the domain root, set `BASE_PATH` (e.g. `/blog`) in the workflow.

## Customization

- [`src/lib/config.ts`](./src/lib/config.ts): Site title, description, URL, navigation and social links.
- [`src/lib/components/Seo.svelte`](./src/lib/components/Seo.svelte), [`src/lib/seo.ts`](./src/lib/seo.ts): Page metadata and link previews.
- [`src/lib/css/*`](./src/lib/css/): CSS styles. Colours are in `shibui.css`, and the type scale and page width in `app.css`.
- [`src/lib/content/blog/*`](./src/lib/content/blog/): Typst helpers, theme and colours shared by the posts.
- [`src/lib/components/article/*`](./src/lib/components/article/): Svelte components for Typst elements.

## Credit

- This blog is based off of the lovely [Tyquire template.](https://github.com/chinzhening/tyquire-template)
- Its theme is inspired by [Shibui.](https://github.com/ntk148v/shibui)
- And, the lovely [typst.](https://github.com/typst/typst)
