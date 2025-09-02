import { db } from '@/utils/db';

// GET
export const GET = async (request, { params }) => {
  try {
    const post = await db.post.findUnique({
      where: {
        id: params.id,
      },
    });

    if (!post) return new Response('Prompt not found', { status: 404 });

    return new Response(JSON.stringify(post), { status: 200 });
  } catch (error) {
    console.log(error);
    return new Response('Failed to fetch all posts', { status: 500 });
  }
};

// PATCH
export const PATCH = async (request, { params }) => {
  const { question, tag } = await request.json();

  try {
    const existingPost = await db.post.findUnique({
      where: { id: params.id },
    });
    if (!existingPost) {
      return new Response('Post not found', { status: 404 });
    }

    await db.post.update({
      where: { id: params.id },
      data: {
        question,
        tag,
      },
    });

    return new Response('Successfully updated the Post', { status: 200 });
  } catch (error) {
    console.error('Error updating post:', error);
    return new Response('Error updating post', { status: 500 });
  }
};

// DELETE
export const DELETE = async (request, { params }) => {
  try {
    await db.post.delete({
      where: { id: params.id },
    });

    return new Response('Post deleted successfully', { status: 200 });
  } catch (error) {
    console.error('Error deleting post:', error);
    return new Response('Error deleting post', { status: 500 });
  }
};
