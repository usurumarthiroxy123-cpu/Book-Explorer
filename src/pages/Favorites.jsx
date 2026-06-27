import { useSelector, useDispatch } from "react-redux";
import { removeBook } from "../features/favoriteSlice";
import { Link } from "react-router-dom";

function Favorites() {
  const books = useSelector((state) => state.favorites.books || []);
  const dispatch = useDispatch();

  return (
    <div className="favorites-container">
      <h1 className="favorites-title">❤️ Favorite Books</h1>

      {books.length === 0 ? (
        <p className="empty-favorites">No favorite books yet</p>
      ) : (
        <div className="favorites-grid">
          {books.map((book) => (
            <div key={book.id} className="favorite-card">

              {book.image && (
                <img
                  src={book.image}
                  alt={book.title}
                  className="favorite-image"
                />
              )}

              <h3 className="favorite-book-title">
                {book.title}
              </h3>

              <p className="favorite-book-author">
                <strong>Author:</strong> {book.author}
              </p>

              {book.price && (
                <p className="favorite-book-price">
                  <strong>Price:</strong> ₹{book.price}
                </p>
              )}

              <div className="favorite-buttons">
                <Link to={`/books/${book.id}`}>
                  <button className="details-btn">View</button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => dispatch(removeBook(book.id))}
                >
                  Remove
                </button>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;