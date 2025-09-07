import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState(false);
  const navigator = useNavigate();

  useEffect(() => {
    const getPosts = async () => {
      try {
        const response = await fetch("http://localhost:7070/posts");
        const data = await response.json();

        if (!response.ok) {
          throw new Error(`HTTP error!`);
        }

        setPosts(data);
      } catch (error) {
        console.error("Произошла ошибка:", error.message);
        setError(true);
      }
    };

    getPosts();
  }, []);

  if (error) {
    return <h1>Ошибка запроса на сервер</h1>;
  }

  return (
    <div className="main_menu_post_contener">
      <h1>Все посты: {posts.length}</h1>
      <button onClick={() => navigator("/posts/new")}>Создать пост</button>
      <div className="post_contener">
        {posts.map((post) => (
          <div
            key={post.id}
            className="post_card"
            onClick={() => navigator(`/posts/${post.id}`)}
          >
            <h2>{post.avtor}</h2>
            <h3>{`${post.content.slice(0, 25)}...`}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}
