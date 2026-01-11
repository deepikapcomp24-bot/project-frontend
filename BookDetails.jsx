import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

function BookDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [commentText, setCommentText] = useState("");
  const [loading, setLoading] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/books/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error("Fetch Book Error:", err);
    }
  };

  /* ❤️ Like */
  const handleLike = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to like this book");

    try {
      setLikeLoading(true);
      const res = await API.post(
        `/books/${id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setBook((prev) => ({ ...prev, likes: res.data.likes }));
    } catch (err) {
      alert("Like failed");
    } finally {
      setLikeLoading(false);
    }
  };

  /* 📦 Request Rental */
  const handleRequestRental = async () => {
    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to request rental");
    if (!book.available) return alert("This book is already rented");

    try {
      await API.post(
        "/rentals/request",
        { bookId: id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Rental request sent 📚");
      fetchBook();
    } catch (err) {
      alert("Rental request failed");
    }
  };

  /* 💬 Comment */
  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) return alert("Please login to comment");

    try {
      setLoading(true);
      await API.post(
        `/books/${id}/comment`,
        { text: commentText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCommentText("");
      fetchBook();
    } catch {
      alert("Comment failed");
    } finally {
      setLoading(false);
    }
  };

  if (!book) {
    return <p className="p-10 text-[#6b5b50]">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-[#fbf4ec] px-6 py-10">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="mb-8 rounded-full bg-[#e8dccf] px-5 py-2 text-sm text-[#4b3b32] hover:bg-[#dfd1c2]"
      >
        ← Back
      </button>

      {/* Main Card */}
      <div className="mx-auto max-w-5xl rounded-3xl bg-white p-10 shadow-lg">
        {/* Top Section */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {/* Image */}
          <div className="flex justify-center">
            <img
              src={book.image || "https://via.placeholder.com/300x450"}
              alt={book.title}
              className="h-[420px] w-[280px] rounded-2xl object-cover shadow-md"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#4b3b32]">
                {book.title}
              </h2>
              <p className="mt-1 text-lg text-[#7a6a5f]">
                by {book.author}
              </p>

              <div className="mt-6 space-y-2 text-sm text-[#6b5b50]">
                <p><strong>ISBN:</strong> {book.isbn}</p>
                <p><strong>Genre:</strong> {book.genre || "N/A"}</p>
                <p><strong>Year:</strong> {book.publicationYear || "N/A"}</p>
                <p>
                  <strong>Status:</strong>{" "}
                  <span className={`font-medium ${book.available ? "text-green-600" : "text-red-500"}`}>
                    {book.available ? "Available" : "Rented"}
                  </span>
                </p>
              </div>

              <p className="mt-6 text-sm leading-relaxed text-[#6b5b50]">
                {book.description}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={handleLike}
                disabled={likeLoading}
                className={`rounded-full bg-[#f3e9dd] px-5 py-2 text-sm text-[#4b3b32] hover:bg-[#e6d8c9] ${
                  likeLoading ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                ❤️ Like ({book.likes || 0})
              </button>

              <button
                onClick={handleRequestRental}
                disabled={!book.available}
                className={`rounded-full px-6 py-2 text-sm text-white ${
                  book.available
                    ? "bg-[#4b3b32] hover:opacity-90"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {book.available ? "📦 Request Rental" : "🚫 Already Rented"}
              </button>

              <span className="text-sm text-[#7a6a5f]">
                💬 {book.comments?.length || 0} Comments
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-[#eadfd4]" />

        {/* Comments */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-[#4b3b32]">
            Comments
          </h3>

          {book.comments?.length === 0 ? (
            <p className="text-sm text-[#7a6a5f]">No comments yet</p>
          ) : (
            <div className="space-y-4">
              {book.comments.map((c, i) => (
                <div key={i} className="rounded-xl bg-[#f7efe6] p-4">
                  <p className="text-sm font-medium text-[#4b3b32]">
                    {c.user?.name || "User"}
                  </p>
                  <p className="text-sm text-[#6b5b50]">{c.text}</p>
                </div>
              ))}
            </div>
          )}

          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Write a comment..."
            rows="3"
            className="mt-6 w-full rounded-xl border border-[#d8c7b5] px-4 py-3 text-sm text-[#4b3b32] focus:outline-none focus:ring-1 focus:ring-[#4b3b32]"
          />

          <button
            onClick={handleAddComment}
            disabled={loading}
            className="mt-4 rounded-xl bg-[#4b3b32] px-7 py-2 text-sm text-white hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;
