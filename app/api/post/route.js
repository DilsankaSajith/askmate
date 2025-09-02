import { db } from '@/utils/db';

export const GET = async (request) => {
  try {
    const posts = await db.post.findMany({
      include: {
        user: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return new Response(JSON.stringify(posts), { status: 200 });
  } catch (error) {
    console.log(error);
    return new Response('Failed to fetch all posts', { status: 500 });
  }
};
