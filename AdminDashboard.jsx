import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  /* =========================
     🔐 ADMIN GUARD
  ========================= */
  useEffect(() => {
    if (!token || role !== "admin") {
      navigate("/login");
    }
  }, [navigate, token, role]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await axios.get("http://localhost:5000/api/admin/books", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setBooks(res.data);
    } catch (err) {
      console.error(err.response?.data || err);

      if (err.response?.status === 401 || err.response?.status === 403) {
        logout(); // 🔴 token invalid → logout
      } else {
        setError(err.response?.data?.message || "Failed to load books");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;

    try {
      await axios.delete(
        `http://localhost:5000/api/admin/delete-book/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchBooks();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Admin Dashboard</h1>
      <p style={styles.subtitle}>Welcome Admin 👑</p>

      <div style={styles.buttons}>
        <button style={styles.button} onClick={() => navigate("/admin/add-book")}>
          ➕ Add New Book
        </button>
        <button style={styles.button} onClick={() => navigate("/admin/users")}>
          👥 View Users
        </button>
        <button style={styles.button} onClick={() => navigate("/admin/rentals")}>
          🔁 Manage Rentals
        </button>
        <button style={styles.button} onClick={fetchBooks}>
          📚 Refresh Books
        </button>
      </div>

      <button onClick={logout} style={styles.logout}>
        🚪 Logout
      </button>

      <div style={{ marginTop: "40px", width: "90%", margin: "auto" }}>
        <h2>📚 All Books</h2>

        {loading && <p>Loading books...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {!loading && !error && books.length === 0 && <p>No books found</p>}

        {!loading && !error && books.length > 0 && (
          <table
            border="1"
            cellPadding="10"
            style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#f0f0f0" }}>
                <th>Image</th>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>ISBN</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {books.map((book) => (
                <tr key={book._id}>
                  <td>
                    <img
                      src={book.image || "/placeholder.jpg"}
                      alt={book.title}
                      width="50"
                    />
                  </td>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.genre}</td>
                  <td>{book.isbn}</td>
                  <td>₹{book.price}</td>
                  <td>
                    <button onClick={() => navigate(`/admin/edit-book/${book._id}`)}>
                      ✏️ Edit
                    </button>
                    <button onClick={() => handleDelete(book._id)}>
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { textAlign: "center", marginTop: "60px", fontFamily: "Arial, sans-serif" },
  title: { fontSize: "32px", marginBottom: "10px" },
  subtitle: { fontSize: "18px", marginBottom: "30px" },
  buttons: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "30px",
  },
  button: {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "6px",
    border: "1px solid #333",
    cursor: "pointer",
    backgroundColor: "#f0f0f0",
  },
  logout: {
    backgroundColor: "red",
    color: "white",
    padding: "10px 24px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    marginBottom: "20px",
  },
};

export default AdminDashboard;
