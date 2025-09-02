import PostCard from './PostCard';

const Profile = ({ name, desc, data, handleEdit, handleDelete }) => {
  return (
    <section className="w-full">
      <h1 className="mt-5 text-5xl font-extrabold leading-[1.15] sm:text-6xl text-left bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent head_text tracking-tight">
        {name} Profile
      </h1>
      <p className="mt-5 text-lg text-gray-600 sm:text-xl  text-left max-w-md">
        {desc}
      </p>

      <div className="mt-10 space-y-6 py-8 sm:columns-2 sm:gap-6 xl:columns-3">
        {data.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            handleEdit={() => handleEdit(post)}
            handleDelete={() => handleDelete(post)}
          />
        ))}
      </div>
    </section>
  );
};

export default Profile;
