import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import ReadingProgress from "../../components/ReadingProgress";
import ShareBar from "../../components/ShareBar";
import CodeBlock from "../../components/CodeBlock";

const postsDirectory = path.join(process.cwd(), "posts");

export async function generateStaticParams() {
  const files = fs.readdirSync(postsDirectory);
  return files.map((file) => ({ slug: file.replace(/\.mdx?$/, "") }));
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  
  // Try to find the matching MDX file
  let fullPath;
  let source;
  
  try {
    // First try the exact slug
    fullPath = path.join(postsDirectory, `${slug}.mdx`);
    source = fs.readFileSync(fullPath, "utf8");
  } catch (error) {
    // If not found, try common variations
    const possibleFiles = [
      `${slug}.mdx`,
      `welcome.mdx`, // fallback to welcome.mdx for demo
    ];
    
    let found = false;
    for (const fileName of possibleFiles) {
      try {
        fullPath = path.join(postsDirectory, fileName);
        source = fs.readFileSync(fullPath, "utf8");
        found = true;
        break;
      } catch (e) {
        continue;
      }
    }
    
    if (!found) {
      // Return a 404-like response or redirect
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="glass-widget text-center">
            <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
            <p>The blog post &quot;{slug}&quot; could not be found.</p>
          </div>
        </div>
      );
    }
  }
  const { content, data } = matter(source);

  // Simple reading time estimate (~200 words per minute)
  const words = content.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.round(words / 200));

  // Compute previous/next posts by date (desc)
  const files = fs.readdirSync(postsDirectory).filter((f) => f.endsWith(".mdx"));
  const postsMeta = files.map((file) => {
    const slugFromFile = file.replace(/\.(mdx|md)$/i, "");
    const raw = fs.readFileSync(path.join(postsDirectory, file), "utf8");
    const { data: fm } = matter(raw);
    return {
      slug: slugFromFile,
      title: fm?.title ?? slugFromFile,
      date: fm?.date ?? "1970-01-01",
    };
  });
  const parseDate = (d) => new Date(d || "1970-01-01").getTime();
  postsMeta.sort((a, b) => parseDate(b.date) - parseDate(a.date));
  const idx = postsMeta.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? postsMeta[idx - 1] : null; // newer
  const next = idx >= 0 && idx < postsMeta.length - 1 ? postsMeta[idx + 1] : null; // older

  return (
    <main className="flex p-5 flex-col lg:flex-row gap-6 justify-center items-start">
      <ReadingProgress />

      {/* Content column */}
      <article className="motion-fade-in w-full lg:max-w-[820px] mx-auto py-4" style={{ minHeight: '60vh' }}>
        {/* Breadcrumbs */}
        <nav className="text-sm text-white/70 mb-2">
          <ol className="flex items-center gap-1">
            <li>
              <Link href="/" className="hover:underline">Home</Link>
            </li>-
            <li className="opacity-60">/</li>
            <li>
              <Link href="/explore" className="hover:underline">Blog</Link>
            </li>
            <li className="opacity-60">/</li>
            <li className="truncate max-w-[60ch]">{data.title}</li>
          </ol>
        </nav>
        {/* Title + meta */}
        <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'var(--font-geist-sans)' }}>
          {data.title}
        </h1>
        <div className="flex flex-wrap items-center gap-2 text-xs opacity-80 mb-4">
          <span className="px-2 py-0.5 rounded-full border border-white/15 bg-white/10">{data.date}</span>
          <span className="px-2 py-0.5 rounded-full border border-white/15 bg-white/10">{readingTime} min read</span>
          {data.category && (
            <span className="px-2 py-0.5 rounded-full bg-white/15 border border-white/10 text-[10px] uppercase tracking-wider">
              {data.category}
            </span>
          )}
          {data.tags && data.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-white/10 border border-white/10 text-xs">#{tag}</span>
          ))}
        </div>

        {/* Cover image */}
        {data.cover && (
          <figure className="relative w-full h-64 md:h-96 mb-8 rounded-2xl overflow-hidden border border-white/20">
            <img src={data.cover} alt={data.title} className="w-full h-full object-cover object-center scale-[1.02]" draggable="false" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </figure>
        )}

        {/* Share */}
        <div className="mb-6"><ShareBar title={data.title} /></div>

        {/* MDX content */}
        <div className="prose prose-invert prose-lg max-w-none">
          <MDXRemote
            source={content}
            components={{
              code: ({ children, className }) => {
                const isBlock = (className || '').includes('language-');
                if (!isBlock) return <code className={className}>{children}</code>;
                return <CodeBlock className={className}>{children}</CodeBlock>;
              },
            }}
          />
        </div>

        {/* Prev/Next navigation */}
        <div className="mt-10 flex flex-col sm:flex-row items-stretch gap-3">
          {next && (
            <Link href={`/blog/${next.slug}`} className="flex-1 rounded-2xl border border-white/20 bg-white/5 p-4 hover:bg-white/10 transition-colors">
              <div className="text-xs uppercase tracking-wider text-white/60">Older</div>
              <div className="font-semibold line-clamp-2">{next.title}</div>
            </Link>
          )}
          {prev && (
            <Link href={`/blog/${prev.slug}`} className="flex-1 rounded-2xl border border-white/20 bg-white/5 p-4 hover:bg-white/10 transition-colors text-right">
              <div className="text-xs uppercase tracking-wider text-white/60">Newer</div>
              <div className="font-semibold line-clamp-2">{prev.title}</div>
            </Link>
          )}
        </div>
      </article>

      {/* Right rail TOC moved to root layout */}
    </main>
  );
}
