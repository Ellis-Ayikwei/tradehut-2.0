import { useEffect } from 'react';

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.content = content;
};

/**
 * Per-page title, description, canonical URL and optional JSON-LD.
 * The SPA only ships one index.html, so without this every route shares the
 * home page's title and description in tabs, shares and search results.
 */
export const usePageMeta = ({
    title,
    description,
    path,
    jsonLd,
}: {
    title: string;
    description: string;
    path?: string;
    jsonLd?: Record<string, unknown>;
}) => {
    useEffect(() => {
        const previousTitle = document.title;
        document.title = title;
        setMeta('meta[name="description"]', 'name', 'description', description);
        setMeta('meta[property="og:title"]', 'property', 'og:title', title);
        setMeta('meta[property="og:description"]', 'property', 'og:description', description);

        const url = path ? `${window.location.origin}${path}` : undefined;
        const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        const previousCanonical = canonical?.href;
        if (canonical && url) canonical.href = url;
        if (url) setMeta('meta[property="og:url"]', 'property', 'og:url', url);

        let script: HTMLScriptElement | undefined;
        if (jsonLd) {
            script = document.createElement('script');
            script.type = 'application/ld+json';
            script.text = JSON.stringify(jsonLd);
            document.head.appendChild(script);
        }

        return () => {
            document.title = previousTitle;
            if (canonical && previousCanonical) canonical.href = previousCanonical;
            script?.remove();
        };
    }, [title, description, path, jsonLd]);
};
