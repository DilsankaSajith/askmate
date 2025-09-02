import { getPostById } from '@/app/actions/postActions';
import AnswerForm from '@/components/AnswerForm';
import Answers from '@/components/Answers';
import PostCard from '@/components/PostCard';

const AnswerPage = async ({ params }) => {
  const post = await getPostById(params.id);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-8">
      <div>
        <PostCard post={post} />
        <AnswerForm postId={params.id} />
      </div>
      <Answers postId={params.id} />
    </section>
  );
};

export default AnswerPage;
