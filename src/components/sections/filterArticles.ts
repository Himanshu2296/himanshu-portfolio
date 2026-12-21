type SearchableArticle = {
  title: string;
  category: string;
  excerpt: string;
  preview: string;
};

export function filterArticles<T extends SearchableArticle>(
  posts: readonly T[], query: string, category: string
): T[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return posts.filter(post => {
    if (category && post.category !== category) return false;
    const text = [post.title, post.excerpt, post.category, post.preview].join(" ").toLowerCase();
    return words.every(word => text.includes(word));
  });
}
