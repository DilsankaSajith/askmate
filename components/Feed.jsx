'use client';

import { useEffect, useState } from 'react';
import PostCard from './PostCard';
import Image from 'next/image';

const PostCardList = ({ data, handleTagClick }) => {
  return (
    <div className="mt-8 space-y-6 py-8 sm:columns-2 sm:gap-6 xl:columns-3">
      {data.map((post) => (
        <PostCard key={post.id} post={post} handleTagClick={handleTagClick} />
      ))}
    </div>
  );
};

const Feed = () => {
  const [searchText, setSearchText] = useState('');
  const [posts, setPosts] = useState([]);
  const [loadingPosts, setloadingPosts] = useState(false);

  const handleSearchChange = (e) => {};

  useEffect(() => {
    const fetchPosts = async () => {
      setloadingPosts(true);
      const response = await fetch('/api/post');
      const data = await response.json();
      setPosts(data);
      setloadingPosts(false);
    };

    fetchPosts();
  }, []);

  return (
    <section className="mt-8 mx-auto w-full max-w-xl flex justify-center items-center flex-col gap-2">
      <h1 className="-mt-5 mb-6 text-5xl font-extrabold leading-[1.15] text-black sm:text-6xl text-center head_text tracking-tight">
        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Questions? AskMate!
        </span>
      </h1>
      <form className="w-full flex justify-center items-center">
        <input
          type="text"
          placeholder="Search for a tag or a username..."
          value={searchText}
          onChange={handleSearchChange}
          required
          className="block w-full rounded-md border border-gray-200 bg-white py-2.5 font-satoshi pl-5 pr-12 text-sm shadow-lg font-medium focus:border-black focus:outline-none focus:ring-0"
        />
      </form>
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
        <PostCardList data={posts} handleTagClick={() => {}} />
      )}
    </section>
  );
};

export default Feed;
