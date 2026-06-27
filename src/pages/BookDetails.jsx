import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/books/${id}`)
      .then((res) => res.json())
      .then((data) => setBook(data));
  }, [id]);

  if (!book) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <img src={book.image} alt={book.title} style={{ width: "200px" }} />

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

      <p><strong>Description:</strong> {book.description}</p>

      <Link to="/books">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default BookDetails;