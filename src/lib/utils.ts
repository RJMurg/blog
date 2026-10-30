// DD/MM/YYYY. In UTC, as `YYYY-MM-DD` parses as UTC midnight and would show
// the previous day for readers west of UTC.
export function formatDate(date: string): string {
    const options: Intl.DateTimeFormatOptions = {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        timeZone: 'UTC'
    };
    return new Date(date).toLocaleDateString('en-GB', options);
}

export function padZero(num: number): string {
    return num.toString().padStart(2, '0');
}

export function toKebabCase(str: string): string {
    return str
        .trim()
        .replace(/([a-z])([A-Z])/g, '$1-$2')
        .replace(/[^a-zA-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .toLowerCase();
}

export function truncate(str: string, limit: number): string {
    if (str.length <= limit) return str;
    const cut = str.lastIndexOf(' ', limit);
    return (cut > 0 ? str.slice(0, cut) : str.slice(0, limit)) + '...';
}

/**
 * Attributes for an `<a>`: absolute `http(s)` links open in a new tab, matching
 * what tyquire's `externalLinks()` does to links in posts.
 */
export function externalLink(href: string): { target?: '_blank'; rel?: string } {
    return /^https?:\/\//i.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}
