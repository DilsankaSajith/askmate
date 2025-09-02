'use client';

import { createAnswer } from '@/app/actions/answerActions';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const AnswerForm = ({ postId }) => {
  const [answer, setAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const submitAnswer = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const res = await createAnswer({ answer, postId });
    if (res.success) {
      router.push('/');
      alert('Answer created!');
      setAnswer('');
    } else {
      alert('Error: ' + res.error);
    }

    setSubmitting(false);
  };

  return (
    <div className="flex flex-col">
      <form className="mt-10 w-full max-w-2xl flex flex-col gap-7 glassmorphism">
        <label className="font-satoshi font-semibold text-base text-gray-700">
          Your Answer
        </label>
        <textarea
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your answer here..."
          required
          className="w-full flex rounded-lg h-[200px] mt-2 p-3 text-sm text-gray-500 outline-0 shadow-sm"
        />
      </form>
      <div className="flex items-center flex-end mx-3 mb-5 gap-4 ml-auto my-4">
        <Link href="/" className="text-gray-500 text-sm">
          Cancel
        </Link>

        <button
          className="px-5 py-1.5 text-sm rounded-full text-white bg-amber-600 cursor-pointer"
          disabled={submitting}
          onClick={submitAnswer}
        >
          {submitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </div>
  );
};

export default AnswerForm;
