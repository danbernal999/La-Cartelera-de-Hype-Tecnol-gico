import { useEffect, useState, useMemo } from 'react';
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

  // States for advanced features
  const [searchTerm, setSearchTerm] = useState('');
  const [authorFilter, setAuthorFilter] = useState('all');
  const [sortBy, setSortBy] = useState('hype');
  const [visibleCount, setVisibleCount] = useState(10);
  const [isLightMode, setIsLightMode] = useState(() => {
    return localStorage.getItem('theme') === 'light';
  });

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
    fetch(`${apiUrl}/videos`)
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

  // Persist theme
  useEffect(() => {
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
    if (isLightMode) {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
  }, [isLightMode]);

  // Derived data: Unique authors for the filter
  const authors = useMemo(() => {
    const uniqueAuthors = new Set(videos.map((v) => v.author));
    return ['all', ...Array.from(uniqueAuthors)].sort();
  }, [videos]);

  // Derived data: Filtered and Sorted list
  const processedVideos = useMemo(() => {
    let result = videos.filter((v) => {
      const matchTitle = v.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchAuthor = authorFilter === 'all' || v.author === authorFilter;
      return matchTitle && matchAuthor;
    });

    result.sort((a, b) => {
      if (sortBy === 'hype') return b.hype - a.hype;
      if (sortBy === 'date') return new Date(b.rawDate) - new Date(a.rawDate);
      if (sortBy === 'author') return a.author.localeCompare(b.author);
      return 0;
    });

    return result;
  }, [videos, searchTerm, authorFilter, sortBy]);

  const displayedVideos = processedVideos.slice(0, visibleCount);
  const hasMore = visibleCount < processedVideos.length;

  const toggleTheme = () => setIsLightMode(!isLightMode);
  const loadMore = () => setVisibleCount((prev) => prev + 10);

  return (
    <div className={`app ${isLightMode ? 'light-mode' : ''}`}>
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">
            <span className="header-icon">🔥</span>
            <div>
              <h1 className="header-title">Cartelera de Hype Tecnológico</h1>
              <p className="header-subtitle">Ranking en tiempo real del contenido más viral</p>
            </div>
          </div>
          
          <div className="header-actions">
            {!loading && !error && (
              <div className="header-badge">
                <span className="badge-count">{processedVideos.length}</span>
                <span className="badge-label">coincidencias</span>
              </div>
            )}
            <button 
              className="theme-toggle" 
              onClick={toggleTheme} 
              aria-label="Cambiar tema"
              title={isLightMode ? 'Modo Oscuro' : 'Modo Claro'}
            >
              {isLightMode ? '🌙' : '☀️'}
            </button>
          </div>
        </div>
      </header>

      <main className="main">
        {!loading && !error && (
          <section className="controls-bar">
            <div className="search-wrapper">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Buscar por título..."
                className="search-input"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setVisibleCount(10); // Reset pagination on search
                }}
              />
            </div>

            <div className="filters-group">
              <div className="filter-item">
                <label>Autor:</label>
                <select 
                  value={authorFilter} 
                  onChange={(e) => {
                    setAuthorFilter(e.target.value);
                    setVisibleCount(10);
                  }}
                  className="control-select"
                >
                  {authors.map(a => (
                    <option key={a} value={a}>{a === 'all' ? 'Todos los canales' : a}</option>
                  ))}
                </select>
              </div>

              <div className="filter-item">
                <label>Ordenar:</label>
                <select 
                  value={sortBy} 
                  onChange={(e) => setSortBy(e.target.value)}
                  className="control-select"
                >
                  <option value="hype">Más Hype</option>
                  <option value="date">Más Recientes</option>
                  <option value="author">Autor (A-Z)</option>
                </select>
              </div>
            </div>
          </section>
        )}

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
            <p className="error-hint">Asegúrate de que el backend está corriendo. (API: <code>{import.meta.env.VITE_API_URL || 'http://localhost:3001/api'}</code>)</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="grid">
              {displayedVideos.map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  isTop={index === 0 && searchTerm === '' && authorFilter === 'all' && sortBy === 'hype'}
                  rank={index + 1}
                  maxHype={processedVideos[0]?.hype || 1}
                  style={{ animationDelay: `${(index % 10) * 50}ms` }}
                />
              ))}
            </div>

            {processedVideos.length === 0 && (
              <div className="empty-state">
                <p>No se encontraron videos que coincidan con tu búsqueda.</p>
              </div>
            )}

            {hasMore && (
              <div className="pagination-container">
                <button className="load-more-btn" onClick={loadMore}>
                  Cargar más videos
                  <span className="btn-sub">Se muestran {visibleCount} de {processedVideos.length}</span>
                </button>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="footer">
        <p>Datos simulados · API NestJS · UI React + Vite</p>
        <p>By: Daniel Bernal © 2026</p>
      </footer>
    </div>
  );
}

export default App;
