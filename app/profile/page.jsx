'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Profile from '@/components/Profile';
import Image from 'next/image';

const ProfilePage = () => {
  const { data: session } = useSession();
  const router = useRouter();

  const [posts, setPosts] = useState([]);
  const [loadingPosts, setloadingPosts] = useState(false);

  const handleEdit = async (post) => {
    router.push(`/update-post?id=${post.id}`);
  };

  const handleDelete = async (post) => {
    const hasConfirmed = confirm('Are you sure you want to delete this post?');

    if (hasConfirmed) {
      try {
        await fetch(`/api/post/${post.id.toString()}`, {
          method: 'DELETE',
        });

        const filteredPosts = posts.filter((p) => p.id !== post.id);
        setPosts(filteredPosts);
      } catch (error) {
        console.log(error);
      }
    }
  };

  useEffect(() => {
    const fetchPosts = async () => {
      setloadingPosts(true);
      const response = await fetch(`/api/users/${session?.user.id}/posts`);
      const data = await response.json();
      setPosts(data);
      setloadingPosts(false);
    };

    if (session?.user.id) fetchPosts();
  }, []);

  return (
    <>
      {loadingPosts ? (
        <div
          style={{
            display: 'flex',
            height: '30vh',
            width: '30vw',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Image src="/loader.gif" height={30} width={30} alt="Loading..." />
        </div>
      ) : (
        <Profile
          name="My"
          desc="Welcome to your personalied profile page"
          data={posts}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
          loadingPosts={loadingPosts}
        />
      )}
    </>
  );
};

export default ProfilePage;
