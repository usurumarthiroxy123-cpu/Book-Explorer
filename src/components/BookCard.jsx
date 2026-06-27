import { useDispatch } from "react-redux";
import { addBook } from "../features/favoriteSlice";
import BookCard from "../components/BookCard";
function BookCard({ book }) {
  const dispatch = useDispatch();

  return (
    <div className="card" style={{ border: "1px solid gray", padding: "10px", margin: "10px" }}>
      <h3>{book.title}</h3>
      <p>{book.author}</p>

      <button onClick={() => dispatch(addBook(book))}>
        ❤️ Add to Favorites
      </button>
    </div>
  );
}

export default BookCard;