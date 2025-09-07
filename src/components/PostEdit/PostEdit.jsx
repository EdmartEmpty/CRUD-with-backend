import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function PostEdit() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [content, setContent] = useState("");
  const [error, setError] = useState(false);
  const navigator = useNavigate();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const response = await fetch(`http://localhost:7070/posts/${id}`);
        const data = await response.json();
        setPost(data.post);
        setContent(data.post.content);
      } catch (error) {
        console.error("Произошла ошибка:", error.message);
        setError(true);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:7070/posts/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error!`);
      }

      if (response.ok) {
        navigator(-1);
      }
    } catch (error) {
      console.error("Произошла ошибка:", error.message);
      setError(true);
    }
  };

  if (error) return <h1>Ошибка на сервере</h1>;

  return (
    <div>
      <h1>Автор {post?.avtor}</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows={5}
          cols={33}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button type="submit">Отправить</button>
      </form>
    </div>
  );
}
