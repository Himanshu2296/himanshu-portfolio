Merge src and content into the project root. Back up local edits first.
If page.tsx has changed locally, keep your version, import listPosts from
@/lib/blog as a named import and replace the entire hardcoded posts array
with const posts = listPosts(). Use post.slug for the React key.

To write a post, copy content/blog/trafficguard-evidence.mdx and rename
it using lowercase words separated by hyphens. Keep the JSON between
the two --- lines valid. Set date to YYYY-MM and draft to true while
editing. Change draft to false to list it on the next build. Dates
control sorting, not scheduled publication. Drafts remain in source
control, so never include private material. Restart dev after edits.
Use only trusted local MDX. This phase lists metadata only. The article
renderer comes in 9.5. No packages required beyond the existing app.
