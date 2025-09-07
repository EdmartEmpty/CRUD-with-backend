import { useParams, useNavigate } from "react-router";
import { useState, useEffect } from "react";

export default function Post() {
  const { id } = useParams();
  const navigator = useNavigate();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const getPost = async () => {
      const response = await fetch(`http://localhost:7070/posts/${id}`);
      const data = await response.json();
      setPost(data.post);
    };

    getPost();
  }, [id]);

  async function handleDelete() {
    const response = await fetch(`http://localhost:7070/posts/${id}`, {
      method: "DELETE",
    });
    if(response.ok){
      navigator('/');
    }
  }

  return (
    <div className="post_card">
      <button onClick={()=> navigator(-1)}>назад</button>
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
