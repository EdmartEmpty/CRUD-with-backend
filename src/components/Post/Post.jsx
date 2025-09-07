import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";

export default function Post() {
  const { id } = useParams();
  const navigator = useNavigate();
  const [post, setPost] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const getPost = async () => {
      try {
        const response = await fetch(`http://localhost:7070/posts/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(`HTTP error!`);
        }

        setPost(data.post);
      } catch (error) {
        console.error("Произошла ошибка:", error.message);
        setError(true);
      }
    };

    getPost();
  }, [id]);

  async function handleDelete() {
    try {
      const response = await fetch(`http://localhost:7070/posts/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`HTTP error!`);
      }

      if (response.ok) {
        navigator("/");
      }
    } catch (error) {
      console.error("Произошла ошибка:", error.message);
      setError(true);
    }
  }
  if (error) {
    return <h1>Ошибка запроса на сервер</h1>;
  }

  return (
    <div className="post_card">
      <button onClick={() => navigator(-1)}>назад</button>
      <p>Дата создания: {new Date(post?.created).toLocaleDateString()}</p>
      <h2>{post?.avtor}</h2>
      <p>{post?.content}</p>
      <div>
        <button onClick={() => navigator(`/posts/${id}/edit`)}>
          Редактировать
        </button>
        <button onClick={() => handleDelete()}>Удалить пост</button>
      </div>
    </div>
  );
}
