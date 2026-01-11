import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    publicationYear: "",
    isbn: "",
    price: "",
    image: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch book details
  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/books/${id}`)
      .then(res => {
        setBook(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        alert("Failed to fetch book details");
      });
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:5000/api/admin/update-book/${id}`, book, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(() => {
        alert("Book updated successfully");
        navigate("/admin"); // redirect back to dashboard
      })
      .catch(err => {
        console.error(err);
        alert("Update failed");
      });
  };

  if (loading) return <p>Loading book...</p>;

  return (
    <div style={{ padding: "40px" }}>
      <h2>Edit Book</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "15px", maxWidth: "400px" }}>
        <input name="title" value={book.title} onChange={handleChange} placeholder="Title" required />
        <input name="author" value={book.author} onChange={handleChange} placeholder="Author" required />
        <input name="genre" value={book.genre} onChange={handleChange} placeholder="Genre" />
        <input name="publicationYear" type="number" value={book.publicationYear} onChange={handleChange} placeholder="Year" />
        <input name="isbn" value={book.isbn} onChange={handleChange} placeholder="ISBN" required />
        <input name="price" type="number" value={book.price} onChange={handleChange} placeholder="Price" />
        <input name="image" value={book.image} onChange={handleChange} placeholder="Image URL" />
        <button type="submit">Update Book</button>
      </form>
    </div>
  );
}

export default EditBook;
