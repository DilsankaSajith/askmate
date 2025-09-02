'use client';

import Form from '@/components/Form';
import { useState } from 'react';
import { createPost } from '../actions/postActions';
import { useRouter } from 'next/navigation';

const AskQuestion = () => {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [post, setPost] = useState({
    question: '',
    tag: '',
  });

  const createQuestion = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const res = await createPost(post);
    if (res.success) {
      router.push('/');
      alert('Post created!');
      setPost({ prompt: '', tag: '' });
    } else {
      alert('Error: ' + res.error);
    }

    setSubmitting(false);
  };

  return (
    <Form
      type="Ask"
      post={post}
      setPost={setPost}
      submitting={submitting}
      handleSubmit={createQuestion}
    />
  );
};

export default AskQuestion;
