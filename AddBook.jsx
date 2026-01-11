import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function AddBook() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    author: "",
    genre: "",
    description: "",
    publicationYear: "",
    isbn: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login again");
      return;
    }

    try {
      // ✅ Use admin endpoint
      await API.post(
        "/admin/add-book",
        {
          ...form,
          price: Number(form.price),
          publicationYear: Number(form.publicationYear),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("📚 Book added successfully");

      // Redirect to admin dashboard
      navigate("/admin");
    } catch (error) {
      console.error("Add Book Error:", error.response?.data || error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f6f1] flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-md p-8">
        <h2 className="text-2xl font-serif text-gray-800 mb-6 text-center">
          Add New Book
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Book Title"
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-gray-500"
          />
          <input
            name="author"
            placeholder="Author Name"
            onChange={handleChange}
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-gray-500"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="genre"
              placeholder="Genre"
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-4 py-2"
            />
            <input
              name="publicationYear"
              type="number"
              placeholder="Year"
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-4 py-2"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              name="isbn"
              placeholder="ISBN"
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-4 py-2"
            />
            <input
              name="price"
              type="number"
              placeholder="Price ₹"
              onChange={handleChange}
              className="rounded-xl border border-gray-300 px-4 py-2"
            />
          </div>

          <input
            name="image"
            placeholder="Book Cover Image URL"
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2"
          />

          {form.image && (
            <div className="flex justify-center">
              <img
                src={form.image}
                alt="Preview"
                className="h-40 rounded-lg shadow-sm object-cover"
              />
            </div>
          )}

          <textarea
            name="description"
            placeholder="Book Description"
            rows="4"
            onChange={handleChange}
            className="w-full rounded-xl border border-gray-300 px-4 py-2 resize-none"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-gray-900 text-white py-2 font-medium tracking-wide hover:bg-gray-800 transition"
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddBook;
