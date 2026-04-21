import { useEffect, useState } from 'react';
import VideoCard from './components/videoCard';
import './App.css';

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

  if (loading) return <div className="status">⏳ Cargando videos...</div>;
  if (error) return <div className="status error">❌ {error}</div>;

  return (
    <div className="app">
      <h1 className="title">🔥 Cartelera de Hype Tecnológico</h1>
      <div className="grid">
        {videos.map((video, index) => (
          <VideoCard key={video.id} video={video} isTop={index === 0} />
        ))}
      </div>
    </div>
  );
}

export default App;
