//TODO Libraries
import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
//TODO API
import api from "../api";
//TODO Context
import { AuthContext } from "../context/AuthContext";
//TODO MUI Components
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Snackbar,
  Alert,
  CircularProgress,
  Fade,
} from "@mui/material";
import { toast } from "react-toastify";
//TODO Main Function
const ArticleDetails = () => {
  //TODO Variables
  const { id } = useParams();
  const { token, username, isAdmin } = useContext(AuthContext);
  //TODO States
  const [article, setArticle] = useState(null);
  const [comment, setComment] = useState("");
  const [editing, setEditing] = useState(null);
  const [editText, setEditText] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState(false);
  const [editingArticle, setEditingArticle] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    author_name: "",
    categories: "",
  });
  //TODO Functions
  const loadArticle = () => {
    api.get(`articles/${id}/`).then((res) => setArticle(res.data));
  };

  const deleteArticle = async () => {
    try {
      setLoading(true);
      await api.delete(`articles/${id}/`);
      setSnackbar(true);
      window.location.href = "/";
      // eslint-disable-next-line no-empty, no-unused-vars
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const startEditArticle = () => {
    setFormData({
      title: article.title,
      content: article.content,
      author_name: article.author_name,
      categories: article.categories.join(", "),
    });
    setEditingArticle(true);
  };

  const saveArticle = async () => {
    try {
      setLoading(true);
      await api.put(`articles/${id}/`, {
        ...formData,
        categories: formData.categories.split(",").map((c) => c.trim()),
      });
      setEditingArticle(false);
      loadArticle();
      // eslint-disable-next-line no-empty, no-unused-vars
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadArticle();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addComment = async () => {
     if(comment === "")
    {
      toast.error("can not add empty comment")
      return
    }
    await api.post(`articles/${id}/comment/`, { content: comment });
    setComment("");
    loadArticle();
  };

  const confirmDelete = (id) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  const handleDelete = async () => {
    try {
      setLoading(true);
      await api.delete(`comment/${deleteId}/delete/`);
      setOpenDialog(false);
      setDeleteId(null);
      setSnackbar(true);
      loadArticle();
      // eslint-disable-next-line no-empty, no-unused-vars
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (c) => {
    setEditing(c.id);
    setEditText(c.content);
  };

  const saveEdit = async (commentId) => {
    if(editText === "")
    {
      toast.error("can not add empty comment")
      return
    }
    await api.put(`comment/${commentId}/edit/`, {
      content: editText,
    });
    setEditing(null);
    loadArticle();
  };

  if (!article)
    return (
      <div className="flex justify-center mt-10">
        <CircularProgress />
      </div>
    );
  //TODO Return
  return (
    <div className="p-6 w-full flex flex-col">
      <div className=" flex items-center justify-between">
        <h2 className="text-3xl text-white">{article.title}</h2>
        <div className=" flex gap-10">
          {isAdmin && !editingArticle && (
            <button
              onClick={startEditArticle}
              className="bg-yellow-600 text-white px-4 py-2 mt-3 rounded cursor-pointer"
            >
              Edit Article
            </button>
          )}
          {isAdmin && (
            <button
              onClick={deleteArticle}
              className="bg-red-700 cursor-pointer text-white px-4 py-2 mt-3 rounded"
            >
              Delete Article
            </button>
          )}
        </div>
      </div>

      {editingArticle ? (
        <div className="mt-4 space-y-3">
          <input
            className="border w-full p-2 border-white text-white"
            placeholder="Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
          />

          <textarea
            className="border w-full p-2 border-white text-white"
            placeholder="Content"
            rows={6}
            value={formData.content}
            onChange={(e) =>
              setFormData({ ...formData, content: e.target.value })
            }
          />

          <input
            className="border w-full p-2 border-white text-white"
            placeholder="Author name"
            value={formData.author_name}
            onChange={(e) =>
              setFormData({ ...formData, author_name: e.target.value })
            }
          />

          <input
            className="border w-full p-2 border-white text-white"
            placeholder="Categories (comma separated)"
            value={formData.categories}
            onChange={(e) =>
              setFormData({ ...formData, categories: e.target.value })
            }
          />

          <div className="flex gap-2">
            <button
              onClick={saveArticle}
              disabled={loading}
              className="bg-green-600 text-white px-4 py-2 cursor-pointer"
            >
              {loading ? "Saving..." : "Save"}
            </button>

            <button
              onClick={() => setEditingArticle(false)}
              className="bg-gray-500 text-white px-4 py-2 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          <p className=" text-2xl text-white mt-10">{article.content}</p>
          <p className="text-xl text-white mt-5">By {article.author_name}</p>
          <p className="text-sm text-gray-900 font-bold mt-5">
            Categories:{" "}
            {article.categories.length > 0
              ? article.categories.join(", ")
              : "None"}
          </p>

          <hr className="my-4 text-white" />

          <h3 className="text-xl text-white mb-2">Comments</h3>

          {article.comments?.map((c) => (
            <Fade in={true} timeout={600} key={c.id}>
              <div className="border border-white p-3 mb-2 rounded shadow-sm transition-all duration-300 hover:shadow-md">
                {editing === c.id ? (
                  <>
                    <textarea
                    style={{color:"white"}}
                      className="border w-full p-2"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                    />

                    <button
                      onClick={() => saveEdit(c.id)}
                      className="bg-green-600 cursor-pointer text-white px-3 py-1 mt-2 mr-2"
                    >
                      Save
                    </button>

                    <button
                      onClick={() => setEditing(null)}
                      className="bg-gray-500 cursor-pointer text-white px-3 py-1 mt-2"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <p className=" text-white">{c.content}</p>
                    <small className=" text-white">By: {c.username}</small>

                    {(username === c.username || isAdmin) && (
                      <div className="mt-2">
                        {isAdmin && username !== c.username ? null : (
                          <>
                            <button
                            style={{background:"#DF9A1B"}}
                              onClick={() => startEdit(c)}
                              className=" text-white px-2 py-1 mr-2 cursor-pointer"
                            >
                              Edit
                            </button>
                          </>
                        )}

                        <button
                          onClick={() => confirmDelete(c.id)}
                          className="bg-red-500 text-white px-2 py-1 cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </Fade>
          ))}
          {token ? (
            <div className="mt-4">
              <textarea
                className="border w-full p-2 border-white text-white"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />

              <button
              style={{background:"#DF9A1B"}}
                onClick={addComment}
                className=" text-white px-4 py-2 mt-2 cursor-pointer"
              >
                Add Comment
              </button>
            </div>
          ) : (
            <p className="mt-4">Login to add comment</p>
          )}
          <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
            <DialogTitle>Delete Comment</DialogTitle>

            <DialogContent>
              Are you sure you want to delete this comment? This action cannot
              be undone.
            </DialogContent>

            <DialogActions>
              <Button onClick={() => setOpenDialog(false)} disabled={loading}>
                Cancel
              </Button>

              <Button
                onClick={handleDelete}
                color="error"
                variant="contained"
                disabled={loading}
                startIcon={
                  loading ? (
                    <CircularProgress size={20} color="inherit" />
                  ) : null
                }
              >
                {loading ? "Deleting..." : "Delete"}
              </Button>
            </DialogActions>
          </Dialog>
          <Snackbar
            open={snackbar}
            autoHideDuration={3000}
            onClose={() => setSnackbar(false)}
          >
            <Alert severity="success" variant="filled">
              Comment deleted successfully
            </Alert>
          </Snackbar>
        </>
      )}
    </div>
  );
};

export default ArticleDetails;
