import Link from "next/link";
import { getAllPosts } from "../../lib/posts";
import ExploreClient from "../components/ExploreClient";

export const metadata = {
  title: "Lumetran / Explore",
  description: "Lumetran Blogs - Explore Page",
};

export default function ExplorePage() {
  // Fetch posts from the posts folder (server-side)
  const posts = getAllPosts();

  return (
    <>
      <header className="z-20 -mx-4 px-4 py-6 pb-3 border-white/40 rounded-t-3xl">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex justify-center">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white mb-2">Explore</h1>
              <p className="text-white/60 text-sm">
                Discover {posts.length} amazing {posts.length === 1 ? 'post' : 'posts'}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Interactive search + filters and results */}
      <ExploreClient allPosts={posts} />
    </>
  );
}