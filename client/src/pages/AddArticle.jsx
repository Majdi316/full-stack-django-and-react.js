//TODO Libraries
import { useState } from "react";
import { useNavigate } from "react-router-dom";
//TODO API
import api from "../api";
//TODO Main Component
const AddArticle = () => {
  //TODO States
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [categories, setCategories] = useState("");
  const [error, setError] = useState("");
  //TODO Variables
  const navigate = useNavigate();
  //TODO Functions
  const submit = async (e) => {
    e.preventDefault();
    if (!title || !author || !content) {
      setError("Title, Author and Content are required");
      return;
    }
    try {
      const categoriesList = categories
        ? categories.split(",").map((c) => c.trim())
        : [];
      await api.post("article/create/", {
        title,
        author_name: author,
        content,
        categories: categoriesList,
      });
      navigate("/articles");
      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setError("Only admin can create articles");
    }
  };
  //TODO Return
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl mb-4 text-white">Add New Article</h2>

      {error && <div className="bg-red-100 text-red-700 p-2 mb-3">{error}</div>}

      <form onSubmit={submit} className="space-y-3">
        <input

          className="border w-full p-2 border-white text-white"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border w-full p-2 border-white text-white"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <textarea
          className="border w-full p-2 border-white text-white"
          placeholder="Content"
          rows="6"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <input
          className="border w-full p-2 border-white text-white"
          placeholder="Categories (comma separated)"
          value={categories}
          onChange={(e) => setCategories(e.target.value)}
        />

        <button style={{background:"#DF9A1B"}} className=" text-white px-4 py-2 cursor-pointer">
          Create Article
        </button>
      </form>
    </div>
  );
};

export default AddArticle;
