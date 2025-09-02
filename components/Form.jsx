import Link from 'next/link';

const Form = ({ type, post, setPost, submitting, handleSubmit }) => {
  return (
    <section className="flex w-full max-w-full flex-start flex-col">
      <h1 className="mt-5 text-5xl font-extrabold leading-[1.15] text-black sm:text-6xl text-left head_text tracking-tight">
        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
          {type} Question
        </span>
      </h1>
      <p className="mt-5 text-lg text-gray-600 sm:text-xl  text-left max-w-md">
        Ask curious questions, discover unique answers, and connect with minds
        around the world — powered by the spark of curiosity and knowledge.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-10 w-full max-w-2xl flex flex-col gap-7 glassmorphism"
      >
        <label className="font-satoshi font-semibold text-base text-gray-700">
          Your Question
        </label>
        <textarea
          value={post.question}
          onChange={(e) => setPost({ ...post, question: e.target.value })}
          placeholder="Write your question here..."
          required
          className="w-full flex rounded-lg h-[200px] mt-2 p-3 text-sm text-gray-500 outline-0 shadow-sm"
        />

        <label className="font-satoshi font-semibold text-base text-gray-700">
          Tag{' '}
          <span className="font-normal">
            (#product, #webdevelopment, #idea)
          </span>
        </label>
        <input
          value={post.tag}
          onChange={(e) => setPost({ ...post, tag: e.target.value })}
          placeholder="#tag"
          required
          className="w-full flex rounded-lg mt-2 p-3 text-sm text-gray-500 outline-0 shadow-sm"
        />

        <div className="flex items-center flex-end mx-3 mb-5 gap-4 ml-auto">
          <Link href="/" className="text-gray-500 text-sm">
            Cancel
          </Link>

          <button
            type="submit"
            disabled={submitting}
            className="px-5 py-1.5 text-sm rounded-full text-white bg-amber-600 cursor-pointer"
          >
            {submitting ? `${type}...` : type}
          </button>
        </div>
      </form>
    </section>
  );
};

export default Form;
