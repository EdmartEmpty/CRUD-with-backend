import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const navigator = useNavigate();

  useEffect(() => {
    const getPosts = async () => {
      const response = await fetch("http://localhost:7070/posts");
      const data = await response.json();
      setPosts(data);
    };

    getPosts();
  }, []);

  return (
    <div className='main_menu_post_contener'>
      <h1>Все посты: {posts.length}</h1>
      <button onClick={() => navigator('/posts/new')}>Создать пост</button>
      <div className="post_contener">
        {posts.map((post) => (
          <div
            key={post.id}
            className="post_card"
            onClick={() => navigator(`/posts/${post.id}`)}
          >
            <h2>{post.avtor}</h2>
            <h3>{`${post.content.slice(0,25)}...`}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
