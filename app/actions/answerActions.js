'use server';

import { db } from '@/utils/db';
import { getSessionUser } from '@/utils/getSessionUser';

// Get answers
export async function getAnswersById(postId) {
  console.log(postId);
  try {
    const answers = await db.answer.findMany({
      where: {
        postId: postId,
      },
      include: {
        user: true,
      },
    });

    return answers;
  } catch (error) {
    console.log(error);
  }
}

// Create answer
export async function createAnswer(data) {
  try {
    const sessionUser = await getSessionUser();

    if (!sessionUser || !sessionUser.userId) {
      throw new Error('User ID is required');
    }

    const { userId } = sessionUser;

    const newAnswer = await db.answer.create({
      data: {
        answer: data.answer,
        userId: userId,
        postId: data.postId,
      },
    });

    return { success: true, answer: newAnswer };
  } catch (error) {
    console.log(error);
    return { success: false, error: 'Failed to create answer' };
  }
}
