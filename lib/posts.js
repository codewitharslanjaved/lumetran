// Server-side only - DO NOT import this in client components
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'posts');

export function getAllPosts() {
  try {
    // Get all MDX files from posts directory
    const fileNames = fs.readdirSync(postsDirectory)
      .filter(name => name.endsWith('.mdx'));
    
    const posts = fileNames.map((fileName) => {
      // Generate unique ID from filename
      const id = fileName.replace(/\.mdx$/, '');
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      
      // Parse frontmatter
      const { data, content } = matter(fileContents);
      
      return {
        id,
        slug: id,
        title: data.title || 'Untitled',
        date: data.date || new Date().toISOString().split('T')[0],
        tags: data.tags || [],
        category: data.category || 'General',
        excerpt: data.excerpt || '',
        image: data.cover || data.image || null,
        author: data.author || 'Anonymous',
        avatar: 'User.jpeg', // Default avatar
        readingTime: calculateReadingTime(content),
        content,
        ...data
      };
    });
    
    // Sort posts by date (newest first)
    return posts.sort((a, b) => new Date(b.date) - new Date(a.date));
  } catch (error) {
    console.error('Error fetching posts:', error);
    return [];
  }
}

export function getPostById(id) {
  try {
    const fullPath = path.join(postsDirectory, `${id}.mdx`);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);
    
    return {
      id,
      slug: id,
      title: data.title || 'Untitled',
      date: data.date || new Date().toISOString().split('T')[0],
      tags: data.tags || [],
      category: data.category || 'General',
      excerpt: data.excerpt || '',
      image: data.cover || data.image || null,
      author: data.author || 'Anonymous',
      avatar: 'User.jpeg',
      readingTime: calculateReadingTime(content),
      content,
      ...data
    };
  } catch (error) {
    console.error(`Error fetching post ${id}:`, error);
    return null;
  }
}

function calculateReadingTime(content) {
  const wordsPerMinute = 200;
  const words = content.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
}

export function getAllPostIds() {
  try {
    const fileNames = fs.readdirSync(postsDirectory)
      .filter(name => name.endsWith('.mdx'));
    
    return fileNames.map((fileName) => ({
      params: {
        slug: fileName.replace(/\.mdx$/, '')
      }
    }));
  } catch (error) {
    console.error('Error getting post IDs:', error);
    return [];
  }
}
