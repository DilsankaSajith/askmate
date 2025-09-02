'use client';

import { useSession } from 'next-auth/react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { buttonVariants } from './ui/button';
import Link from 'next/link';

const PostCard = ({ post, handleTagClick, handleEdit, handleDelete }) => {
  const { data: session } = useSession();
  const pathName = usePathname();

  return (
    <div className="flex-1 break-inside-avoid rounded-lg border border-gray-300 bg-white/20 bg-clip-padding p-6 pb-4 backdrop-blur-lg backdrop-filter md:w-[360px] w-full h-fit shadow-lg">
      <div className="flex justify-between items-start gap-5">
        <div className="flex-1 flex justify-start items-center gap-3 cursor-pointer">
          <Image
            src={post.user.image}
            alt="user_image"
            width={40}
            height={40}
            className="rounded-full object-contain"
          />
          <div className="flex flex-col">
            <h3 className="font-semibold text-gray-900">
              {post.user.username}
            </h3>
            <p className="text-sm text-gray-500">{post.user.email}</p>
          </div>
        </div>
      </div>
      <p className="my-4 text-sm text-gray-700">{post.question}</p>
      <div className="flex items-center justify-between">
        <p
          className="text-sm bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent cursor-pointer"
          onClick={() => handleTagClick && handleTagClick(post.tag)}
        >
          {post.tag}
        </p>
        <Link
          href={`/post/${post.id}/answer`}
          className={buttonVariants({
            size: 'sm',
          })}
        >
          Answer
        </Link>
      </div>

      {session?.user.id === post.user.id && pathName === '/profile' && (
        <div className="mt-5 flex items-center justify-center gap-4 border-t border-gray-100 pt-3">
          <p
            className="bg-gradient-to-r from-green-400 to-green-500 bg-clip-text text-transparent text-sm cursor-pointer"
            onClick={handleEdit}
          >
            Edit
          </p>
          <p
            className="bg-gradient-to-r from-amber-500 via-orange-600 to-yellow-500 bg-clip-text text-transparent text-sm cursor-pointer"
            onClick={handleDelete}
          >
            Delete
          </p>
        </div>
      )}
    </div>
  );
};

export default PostCard;
