import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addBook } from "../features/favoriteSlice";
import api from "../services/api";

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [budget, setBudget] = useState("All");
  const [sort, setSort] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    fetchBooks();
  }, []);

  // ✅ API CALL (FIXED)
  function fetchBooks() {
    api
      .get("/books")
      .then((res) => setBooks(res.data))
      .catch((err) => console.log("FETCH ERROR:", err));
  }

  // ✅ DELETE (FIXED)
  function deleteBook(id) {
    api
      .delete(`/books/${id}`)
      .then(() => fetchBooks())
      .catch((err) => console.log("DELETE ERROR:", err));
  }

  // 🔍 FILTER LOGIC
  const filteredBooks = books.filter((book) => {
    const searchMatch = book.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const budgetMatch =
      budget === "All" ||
      (budget === "Low" && book.price <= 300) ||
      (budget === "Medium" && book.price > 300 && book.price <= 600) ||
      (budget === "High" && book.price > 600);

    return searchMatch && budgetMatch;
  });

  let finalBooks = [...filteredBooks];

  if (sort === "high") {
    finalBooks.sort((a, b) => b.rating - a.rating);
  }

  if (sort === "low") {
    finalBooks.sort((a, b) => a.rating - b.rating);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Books 📚</h1>

      <Link to="/add-book">
        <button style={{ marginBottom: "15px" }}>➕ Add Book</button>
      </Link>

      {/* FILTERS */}
      <div style={{ marginBottom: "15px", display: "flex", gap: "10px" }}>
        <input
          type="text"
          placeholder="Search Books..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select value={budget} onChange={(e) => setBudget(e.target.value)}>
          <option value="All">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Select</option>
          <option value="high">High To Low</option>
          <option value="low">Low To High</option>
        </select>
      </div>

      {/* BOOKS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "15px",
        }}
      >
        {finalBooks.length > 0 ? (
          finalBooks.map((book) => (
            <div
              key={book.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                background: "#fff",
              }}
            >
              <img
                src={book.image}
                alt={book.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <h3>{book.title}</h3>
              <p><strong>Author:</strong> {book.author}</p>
              <p><strong>Price:</strong> ₹{book.price}</p>
              <p><strong>Rating:</strong> ⭐ {book.rating ?? "N/A"}</p>

              <div style={{ display: "flex", gap: "5px" }}>
                <button
                className="fav-btn"
                onClick={() => {
                  dispatch(addBook(book));
                  alert("Book added to favorites!");
                  }}
                  >
                    addFav
                </button>

                <Link to={`/books/${book.id}`}>
                  <button className="details-btn">View</button>
                </Link>

                <Link to={`/edit-book/${book.id}`}>
                  <button className="edit-btn">Edit</button>
                </Link>

                <button
                  className="delete-btn"
                  onClick={() => deleteBook(book.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No books found</p>
        )}
      </div>
    </div>
  );
}

export default Books;