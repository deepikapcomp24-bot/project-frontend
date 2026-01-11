import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminBooks() {
  const [books, setBooks] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      alert("Admin not logged in");
      return;
    }

    axios
      .get("http://localhost:5000/api/admin/books", { // full backend URL
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setBooks(res.data))
      .catch(err => {
        console.error("Books API error:", err.response?.data || err);
        alert(err.response?.data?.message || "Failed to load books");
      });
  }, [token]);

  return (
    <div style={{ padding: "30px" }}>
      <h2>📚 All Books</h2>
      {books.length === 0 ? (
        <p>No books found</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.map(book => (
              <tr key={book._id}>
                <td>{book.title}</td>
                <td>{book.author}</td>
                <td>{book.isbn}</td>
                <td>{book.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AdminBooks;
