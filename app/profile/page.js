import React from 'react'
import { getAllPosts } from '../../lib/posts';
import ProfileClient from '../components/ProfileClient';

export const metadata = {
    title: "Lumetran / Profile",
    description: "Lumetran Blogs - Profile Page",
  };

const ProfilePage = () => {
    const posts = getAllPosts();
    return (
        <>
            <ProfileClient allPosts={posts} />
        </>
    )
}

export default ProfilePage