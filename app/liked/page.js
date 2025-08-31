import { getAllPosts } from '../../lib/posts';
import LikedPosts from '../components/LikedPosts';

export const metadata = {
  title: "Lumetran / Liked",
  description: "Lumetran Blogs - Liked Posts Page",
};

export default function LikedPage() {
  // Fetch all posts on server-side
  const allPosts = getAllPosts();

  return <LikedPosts allPosts={allPosts} />;
}