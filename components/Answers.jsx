'use server';

import { getAnswersById } from '@/app/actions/answerActions';
import Image from 'next/image';

const Answers = async ({ postId }) => {
  const answers = await getAnswersById(postId);

  return (
    <div>
      <h1 className="text-2xl font-extrabold leading-[1.15] text-black sm:text-4xl text-left head_text tracking-tight mb-8">
        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          Answers ({answers.length})
        </span>
      </h1>

      <div className="flex flex-col items-start gap-4">
        {answers?.map((a) => (
          <div className="flex-1 break-inside-avoid rounded-lg border border-gray-300 bg-white/20 bg-clip-padding p-6 pb-4 backdrop-blur-lg backdrop-filter md:w-[360px] w-full h-fit shadow-lg">
            <div className="flex justify-between items-start gap-5">
              <div className="flex-1 flex justify-start items-center gap-3 cursor-pointer">
                <Image
                  src={a.user.image}
                  alt="user_image"
                  width={40}
                  height={40}
                  className="rounded-full object-contain"
                />
                <div className="flex flex-col">
                  <h3 className="font-semibold text-gray-900">
                    {a.user.username}
                  </h3>
                  <p className="text-sm text-gray-500">{a.user.email}</p>
                </div>
              </div>
            </div>
            <p className="my-4 text-sm text-gray-700">{a.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Answers;
