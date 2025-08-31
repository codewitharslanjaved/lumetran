import { getAllPosts } from '../../lib/posts';
import Bookmarks from '../components/Bookmarks';

export const metadata = {
  title: "Lumetran / Bookmarks",
  description: "Lumetran Blogs - Bookmarks Page",
};

export default function BookmarksPage() {
  // Fetch all posts on server-side
  const allPosts = getAllPosts();

  return <Bookmarks allPosts={allPosts} />;
}