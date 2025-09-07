import { useState } from "react";
import { useNavigate } from "react-router";

export default function PostCreate() {
  const [content, setContent] = useState({ content: "", avtor: "" });
  const navigator = useNavigate();
  const [error, setError] = useState();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      if (content.avtor === "") {
        throw new Error("Avtor must be!");
      }
      const response = await fetch("http://localhost:7070/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(content),
      });

      if (!response.ok) {
        throw new Error(`HTTP error!`);
      }

      if (response.ok) {
        navigator("/");
      }
    } catch (error) {
      console.error("Произошла ошибка:", error.message);
      if (error.message.includes("Avtor")) {
        alert("Пожалуйста, введите данные");
      } else {
        setError(true);
      }
    }
  }

  const handleChange = (field) => (e) => {
    setContent((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  if (error) return <h1>Ошибка на сервере</h1>;

  return (
    <div className="post_form">
      <div className="header_form">
        <h1>Создать пост</h1>
        <button className="close__create__post" onClick={() => navigator("/")}>
          X
        </button>
      </div>
      <form className="form__box" onSubmit={handleSubmit}>
        <input
          type="text"
          onChange={handleChange("avtor")}
          placeholder="Автор"
        />
        <textarea onChange={handleChange("content")} rows={5} cols={33} />

        <button type="submit">Создать пост</button>
      </form>
    </div>
  );
}
