import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

function BookCard({ book }) {
  const navigate = useNavigate();

  return (
    <motion.div
      onClick={() => navigate(`/books/${book._id}`)}
      className="w-[240px] cursor-pointer bg-[#fdfaf7]
                 rounded-2xl p-4 shadow-sm"
      variants={{
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
      }}
      whileHover={{ y: -8, scale: 1.04 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <img
        src={book.image || "https://via.placeholder.com/240x320"}
        alt={book.title}
        className="h-[300px] w-full rounded-xl object-cover"
      />

      <h3 className="mt-4 font-medium text-[#3a2f2a] line-clamp-2">
        {book.title}
      </h3>

      <p className="mt-1 text-sm text-[#6b5b50]">
        {book.author}
      </p>
    </motion.div>
  );
}

export default BookCard;
