import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home">
      <div className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">🎬 Streaming Platform</p>
          <h1 className="hero-title">
            Temukan Film <span className="highlight">Favoritmu</span>
          </h1>
          <p className="hero-subtitle">
            Nikmati koleksi film terbaik dari berbagai genre. Cari, tambah, dan
            kelola film kesukaanmu dengan mudah.
          </p>
          <div className="hero-buttons">
            <button
              className="btn-primary"
              onClick={() => navigate("/movies")}
            >
              Jelajahi Film
            </button>
            <button className="btn-secondary" onClick={() => navigate("/add")}>
              + Tambah Film
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">🎥</div>
          <div className="hero-card hero-card-2">🍿</div>
          <div className="hero-card hero-card-3">⭐</div>
        </div>
      </div>

      <div className="features">
        <div className="feature-item">
          <span className="feature-icon">🎯</span>
          <h3>CRUD Lengkap</h3>
          <p>Tambah, lihat, edit, dan hapus data film dengan API dinamis</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">⚡</span>
          <h3>Real-time API</h3>
          <p>Data tersinkron dengan MockAPI secara real-time</p>
        </div>
        <div className="feature-item">
          <span className="feature-icon">📱</span>
          <h3>Responsive</h3>
          <p>Tampilan optimal di desktop maupun mobile</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
