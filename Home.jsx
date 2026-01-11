import { useEffect, useState } from "react";
import API from "../api/api"; // Axios instance
import BookCard from "../components/BookCard";

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    API.get("/books")
      .then((res) => setBooks(res.data || []))
      .catch((err) => console.error("Home books fetch error:", err));
  }, []);

  const filteredBooks = books.filter(
    (b) =>
      b.title?.toLowerCase().includes(search.toLowerCase()) ||
      b.author?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-[#f6efe7] min-h-screen">
      <div className="px-20 mb-16">
        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-[380px] rounded-full border border-[#cbb8a5] bg-[#fdfaf7] px-6 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#b8a89a]"
        />
      </div>

      <div className="px-20 pb-24 flex flex-wrap justify-center gap-14">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => <BookCard key={book._id} book={book} />)
        ) : (
          <p>No books found</p>
        )}
      </div>
    </div>
  );
}

export default Home;
