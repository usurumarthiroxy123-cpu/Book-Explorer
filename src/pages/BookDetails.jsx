import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    api
      .get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div className="details-container">
      <div className="details-image">
        <img src={book.image} alt={book.title} />
      </div>

      <div className="details-content">
        <h1>{book.title}</h1>

        <p><strong>Author:</strong> {book.author}</p>

        <p><strong>Price:</strong> ₹{book.price}</p>

        <p><strong>Year:</strong> {book.year}</p>

        <p><strong>Genre:</strong> {book.genre}</p>

        <p><strong>Language:</strong> {book.language}</p>

        <p><strong>Pages:</strong> {book.pages}</p>

        <p><strong>Publisher:</strong> {book.publisher}</p>

        <p><strong>Availability:</strong> {book.Availability}</p>

        <p><strong>Rating:</strong> ⭐ {book.rating}</p>

        <h3 className="description-title">
          Description
        </h3>

        <p className="description">
          {book.description}
        </p>

        <Link to="/books">
          <button className="back-btn">
            Back to Books
          </button>
        </Link>
      </div>
    </div>
  );
}

export default BookDetails;