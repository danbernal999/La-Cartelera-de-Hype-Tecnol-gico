import { useEffect, useState } from 'react';
import VideoCard from './components/videoCard.jsx';
import './App.css';

function SkeletonCard({ wide }) {
  return (
    <div className={`skeleton-card ${wide ? 'skeleton-wide' : ''}`}>
      <div className="skeleton-img" />
      <div className="skeleton-body">
        <div className="skeleton-line long" />
        <div className="skeleton-line medium" />
        <div className="skeleton-line short" />
        <div className="skeleton-bar" />
      </div>
    </div>
  );
}

function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/videos')
      .then((res) => {
        if (!res.ok) throw new Error('Error al obtener los videos');
        return res.json();
      })
      .then((data) => {
        setVideos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-icon">🔥</span>
            <div>
              <h1 className="header-title">Cartelera de Hype Tecnológico</h1>
              <p className="header-subtitle">Ranking en tiempo real del contenido más viral</p>
            </div>
          </div>
          {!loading && !error && (
            <div className="header-badge">
              <span className="badge-count">{videos.length}</span>
              <span className="badge-label">videos rankeados</span>
            </div>
          )}
        </div>
      </header>

      <main className="main">
        {loading && (
          <div className="grid">
            <SkeletonCard wide />
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {error && (
          <div className="error-state">
            <span className="error-icon">⚠️</span>
            <h2>No se pudo cargar la cartelera</h2>
            <p>{error}</p>
            <p className="error-hint">Asegúrate de que el backend está corriendo en <code>http://localhost:3001</code></p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid">
            {videos.map((video, index) => (
              <VideoCard
                key={video.id}
                video={video}
                isTop={index === 0}
                rank={index + 1}
                maxHype={videos[0]?.hype || 1}
                style={{ animationDelay: `${index * 60}ms` }}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Datos simulados · API NestJS · UI React + Vite</p>
      </footer>
    </div>
  );
}

export default App;
