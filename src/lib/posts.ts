import { getCollection } from 'astro:content';

// Newest first. Posts with the same date are ordered by filename.
export async function getPosts() {
  return (await getCollection('posts')).sort(
    (a, b) => b.data.date.valueOf() - a.data.date.valueOf() || (a.id < b.id ? -1 : 1)
  );
}
