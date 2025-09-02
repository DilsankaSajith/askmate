'use server';

import { db } from '@/utils/db';
import { getSessionUser } from '@/utils/getSessionUser';

// Get a post
export async function getPostById(postId) {
  try {
    const post = await db.post.findUnique({
      where: {
        id: postId,
      },
      include: {
        user: true,
      },
    });

    if (!post) throw new Error('Post not found');

    return post;
  } catch (error) {
    console.log(error);
  }
}

// Create a new post
export async function createPost(data) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser || !sessionUser.userId) {
      throw new Error('User ID is required');
    }

    const { userId } = sessionUser;

    const newPost = await db.post.create({
      data: {
        question: data.question,
        tag: data.tag,
        userId: userId,
      },
    });

    return { success: true, post: newPost };
  } catch (error) {
    console.log(error);
    return { success: false, error: 'Failed to create post' };
  }
}
