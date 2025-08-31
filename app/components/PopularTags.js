import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import Link from 'next/link';

const postsDirectory = path.join(process.cwd(), 'posts');

export default function PopularTags() {
  let tagsCount = new Map();
  try {
    const files = fs.readdirSync(postsDirectory).filter(f => f.endsWith('.mdx'));
    for (const file of files) {
      const full = path.join(postsDirectory, file);
      const raw = fs.readFileSync(full, 'utf8');
      const { data } = matter(raw);
      const tags = Array.isArray(data.tags) ? data.tags : [];
      for (const t of tags) {
        tagsCount.set(t, (tagsCount.get(t) || 0) + 1);
      }
    }
  } catch (e) {
    tagsCount = new Map();
  }

  const popular = Array.from(tagsCount.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12);

  if (popular.length === 0) return null;

  return (
    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-4">
      <div className="font-semibold mb-2">Popular Tags</div>
      <div className="flex flex-wrap gap-2">
        {popular.map(([tag, count]) => (
          <Link
            key={tag}
            href={`/explore?tag=${encodeURIComponent(tag)}`}
            className="px-2.5 py-1 rounded-full text-sm border border-white/20 bg-white/10 hover:bg-white/15"
          >
            #{tag} <span className="opacity-70">({count})</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
