import { BlogPost, BLOG_POSTS as BLOG_POSTS_RO } from './blogPosts.ro';
import { BLOG_POSTS_EN } from './blogPosts.en';
import { BLOG_POSTS_ZH } from './blogPosts.zh';
import { BLOG_POSTS_DE } from './blogPosts.de';
import { BLOG_POSTS_FR } from './blogPosts.fr';

const POSTS_BY_LOCALE: Record<string, BlogPost[]> = {
    ro: BLOG_POSTS_RO,
    en: BLOG_POSTS_EN,
    zh: BLOG_POSTS_ZH,
    de: BLOG_POSTS_DE,
    fr: BLOG_POSTS_FR,
};

/* ── Re-export type and main RO posts list to maintain compatibility ── */
export type { BlogPost };
export const BLOG_POSTS = BLOG_POSTS_RO; // Legacy export for non-localized loops if any

/* ── Helper: Get post by slug, falling back to RO if untranslated ── */
export function getPostBySlug(slug: string, locale: string = 'ro'): BlogPost | undefined {
    const posts = POSTS_BY_LOCALE[locale] || BLOG_POSTS_RO;
    
    // Attempt matched slug in requested locale
    let post = posts.find((p) => p.slug === slug);
    
    // Fallback to RO mapping if not fully translated in this locale
    if (!post) {
       post = BLOG_POSTS_RO.find((p) => p.slug === slug);
    }
    return post;
}

/* ── Helper: Get all slugs (for generateStaticParams) ── */
export function getAllSlugs(): string[] {
    return BLOG_POSTS_RO.map((post) => post.slug);
}

/* ── Helper: Get all localized posts, falling back to RO individually ── */
export function getPostsByLocale(locale: string = 'ro'): BlogPost[] {
   const posts = POSTS_BY_LOCALE[locale] || BLOG_POSTS_RO;
   
   return BLOG_POSTS_RO.map((roPost) => {
       const locPost = posts.find((p) => p.slug === roPost.slug);
       return locPost ? locPost : roPost;
   });
}
