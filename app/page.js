import Link from "next/link";
import { getAllPosts } from "../lib/posts";
import PostCard from "./components/PostCard";

export const metadata = {
  title: "Lumetran / Home",
  description: "Lumetran Blogs - Home Page",
};

export default function Home() {
  // Fetch posts from the posts folder (server-side)
  const posts = getAllPosts();

  return (
    <>
      <header className="z-20 -mx-4 px-4 pt-3 max-[600px]:pt-1 pb-3 border-white/40 rounded-t-3xl">
        <div className="flex items-center gap-3">
          {/* Threads button (left) */}
          <button
            aria-label="Threads"
            className="shrink-0 h-12 w-12 scale-125 ml-2 rounded-full flex   items-center justify-center"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300" role="img" aria-label="LumeTran logo">
              <path d="M110 80 H138 V220 H110 A24 24 0 0 1 86 196 V104 A24 24 0 0 1 110 80 Z" fill="#ffffff" />
              <path d="M29 80 H200 A24 24 0 0 1 224 104 V132 H170 V220 H165 Z" fill="#ffffff" />
            </svg>
          </button>

          {/* Center search bar */}
          <div className="flex-1 flex justify-center">
            <div className="w-full max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full h-10 rounded-full bg-white/10 border border-white/60 placeholder-white/80 text-white px-4 pr-10 outline-none focus:border-neutral-400 transition-colors"
                />
                {/* settings icon will be on the right group, leave space here */}
                <div className="absolute right-3 top-2 h-full">
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 22 22" fill="none" className="injected-svg" data-src="https://cdn.hugeicons.com/icons/search-02-stroke-standard.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
                    <path d="M15 15L16.5 16.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M16.9333 19.0252C16.3556 18.4475 16.3556 17.5109 16.9333 16.9333C17.5109 16.3556 18.4475 16.3556 19.0252 16.9333L21.0667 18.9748C21.6444 19.5525 21.6444 20.4891 21.0667 21.0667C20.4891 21.6444 19.5525 21.6444 18.9748 21.0667L16.9333 19.0252Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                    <path d="M16.5 9.5C16.5 5.63401 13.366 2.5 9.5 2.5C5.63401 2.5 2.5 5.63401 2.5 9.5C2.5 13.366 5.63401 16.5 9.5 16.5C13.366 16.5 16.5 13.366 16.5 9.5Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Settings button (right) */}
          <Link
          href={'/settings'}
            aria-label="Settings"
            className="shrink-0 h-10 w-10 rounded-full backdrop-blur-3xl bg-white/10 border cursor-pointer hover:bg-white/20 transition-all flex items-center justify-center"
          >
             <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" className="injected-svg" data-src="https://cdn.hugeicons.com/icons/settings-02-stroke-rounded.svg?v=2.0" xmlnsXlink="http://www.w3.org/1999/xlink" role="img" color="#ffffff">
              <path d="M15.5 12C15.5 13.933 13.933 15.5 12 15.5C10.067 15.5 8.5 13.933 8.5 12C8.5 10.067 10.067 8.5 12 8.5C13.933 8.5 15.5 10.067 15.5 12Z" stroke="#ffffff" strokeWidth="2"></path>
              <path d="M21.011 14.0965C21.5329 13.9558 21.7939 13.8854 21.8969 13.7508C22 13.6163 22 13.3998 22 12.9669V11.0332C22 10.6003 22 10.3838 21.8969 10.2493C21.7938 10.1147 21.5329 10.0443 21.011 9.90358C19.0606 9.37759 17.8399 7.33851 18.3433 5.40087C18.4817 4.86799 18.5509 4.60156 18.4848 4.44529C18.4187 4.28902 18.2291 4.18134 17.8497 3.96596L16.125 2.98673C15.7528 2.77539 15.5667 2.66972 15.3997 2.69222C15.2326 2.71472 15.0442 2.90273 14.6672 3.27873C13.208 4.73448 10.7936 4.73442 9.33434 3.27864C8.95743 2.90263 8.76898 2.71463 8.60193 2.69212C8.43489 2.66962 8.24877 2.77529 7.87653 2.98663L6.15184 3.96587C5.77253 4.18123 5.58287 4.28891 5.51678 4.44515C5.45068 4.6014 5.51987 4.86787 5.65825 5.4008C6.16137 7.3385 4.93972 9.37763 2.98902 9.9036C2.46712 10.0443 2.20617 10.1147 2.10308 10.2492C2 10.3838 2 10.6003 2 11.0332V12.9669C2 13.3998 2 13.6163 2.10308 13.7508C2.20615 13.8854 2.46711 13.9558 2.98902 14.0965C4.9394 14.6225 6.16008 16.6616 5.65672 18.5992C5.51829 19.1321 5.44907 19.3985 5.51516 19.5548C5.58126 19.7111 5.77092 19.8188 6.15025 20.0341L7.87495 21.0134C8.24721 21.2247 8.43334 21.3304 8.6004 21.3079C8.76746 21.2854 8.95588 21.0973 9.33271 20.7213C10.7927 19.2644 13.2088 19.2643 14.6689 20.7212C15.0457 21.0973 15.2341 21.2853 15.4012 21.3078C15.5682 21.3303 15.7544 21.2246 16.1266 21.0133L17.8513 20.034C18.2307 19.8187 18.4204 19.711 18.4864 19.5547C18.5525 19.3984 18.4833 19.132 18.3448 18.5991C17.8412 16.6616 19.0609 14.6226 21.011 14.0965Z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"></path>
            </svg>
          </Link>
        </div>
      </header>

      <div className="space-y-8 pt-4">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </>
  );
}
