import { resolve } from '$app/paths';

export const title = "Ruán's Blog";
export const name = 'Ruán';
export const description =
    "A blog where I post about things I've done, or things I want to talk about";
export const siteUrl: string = 'https://blog.rjm.ie';
export const socialImageUrl: string = '';
export const repositoryUrl = 'https://github.com/rjmurg/blog';
export const year = new Date().getFullYear();
export const pages: { name: string; href: string }[] = [
    { name: 'RJM.ie', href: 'https://rjm.ie' },
    { name: 'Posts', href: resolve(`/posts`) },
    { name: 'Tags', href: resolve(`/tags`) }
];
export const socials: { name: string; href: string }[] = [
    { name: 'GitHub', href: 'https://github.com/rjmurg' },
    { name: 'RSS', href: resolve('/rss.xml') }
];
