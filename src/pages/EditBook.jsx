import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({
    title: "",
    author: "",
    image: "",
    price: "",
    year: "",
    genre: "",
    language: "",
    pages: "",
    publisher: "",
    Availability: "",   // ✅ FIXED
    rating: "",
    description: "",
  });

  useEffect(() => {api.get(`/books/${id}`)
      .then((res) => res.json())
      .then((data) =>
        setBook({
          ...data,
          Availability: data.Availability || "",
        })
      )
      .catch((err) => console.log(err));
  }, [id]);

  function handleChange(e) {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
  e.preventDefault();

  api
    .put(`/books/${id}`, book)
    .then(() => navigate("/books"))
    .catch((err) => console.log(err));
}

  return (
    <div className="form-container">
      <h1>Edit Book</h1>

      <form onSubmit={handleSubmit} className="book-form">

        <input
          type="text"
          name="title"
          value={book.title}
          onChange={handleChange}
          placeholder="Title"
        />

        <input
          type="text"
          name="author"
          value={book.author}
          onChange={handleChange}
          placeholder="Author"
        />

        <input
          type="text"
          name="image"
          value={book.image}
          onChange={handleChange}
          placeholder="Image URL"
        />

        <input
          type="number"
          name="price"
          value={book.price}
          onChange={handleChange}
          placeholder="Price"
        />

        <input
          type="number"
          name="year"
          value={book.year}
          onChange={handleChange}
          placeholder="Year"
        />

        <input
          type="text"
          name="genre"
          value={book.genre}
          onChange={handleChange}
          placeholder="Genre"
        />

        <input
          type="text"
          name="language"
          value={book.language}
          onChange={handleChange}
          placeholder="Language"
        />

        <input
          type="number"
          name="pages"
          value={book.pages}
          onChange={handleChange}
          placeholder="Pages"
        />

        <input
          type="text"
          name="publisher"
          value={book.publisher}
          onChange={handleChange}
          placeholder="Publisher"
        />

        <input
          type="text"
          name="Availability"
          value={book.Availability}
          onChange={handleChange}
          placeholder="Availability"
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          value={book.rating}
          onChange={handleChange}
          placeholder="Rating"
        />

        <textarea
          name="description"
          value={book.description}
          onChange={handleChange}
          placeholder="Description"
        />

        <button className="edit-btn">
          Update Book
        </button>

      </form>
    </div>
  );
}

export default EditBook;