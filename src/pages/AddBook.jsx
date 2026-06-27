import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    image: "",
    price: "",
    year: "",
    summary: "",
  });

  function handleChange(e) {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
  e.preventDefault();

  api
    .post("/books", book)
    .then(() => navigate("/books"))
    .catch((err) => console.log("ADD ERROR:", err));
}

  return (
    <div className="form-container">
      <h1>Add Book</h1>

      <form onSubmit={handleSubmit} className="book-form">
        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={book.image}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="price"
          placeholder="Price (₹)"
          value={book.price}
          onChange={handleChange}
        />

        <input
          type="number"
          name="year"
          placeholder="Published Year"
          value={book.year}
          onChange={handleChange}
        />

        <textarea
          name="summary"
          placeholder="Book Summary"
          value={book.summary}
          onChange={handleChange}
        />

        <button type="submit" className="add-btn">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default AddBook;