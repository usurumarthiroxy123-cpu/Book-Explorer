import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const user = useSelector((state) => state.auth.user);
  const favorites = useSelector((state) => state.favorites.books);

  return (
    <nav>
      <Link to="/">Home</Link>

      <Link to="/books">Books</Link>

      <Link to="/favorites">
        Favorites ({favorites.length})
      </Link>

      {!user ? (
        <>
          <Link to="/register">Register</Link>
          <Link to="/login">Login</Link>
        </>
      ) : (
        <Link to="/logout">Logout</Link>
      )}
    </nav>
  );
}

export default Navbar;