import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-logo">🎬</span>
        <span className="brand-name">19010</span>
      </div>
      <ul className="navbar-links">
        <li>
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/movies"
            className={location.pathname === "/movies" ? "active" : ""}
          >
            Movies
          </Link>
        </li>
        <li>
          <Link
            to="/add"
            className={location.pathname === "/add" ? "active" : ""}
          >
            + Tambah Film
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
