import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="overlay">
        <h1>Book Explorer</h1>

        <p>
          Discover amazing books, authors and stories
          from around the world.
        </p>

        <Link to="/books">
          <button>Explore Books</button>
        </Link>
      </div>
    </div>
  );
}

export default Home;