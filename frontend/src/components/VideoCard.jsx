function VideoCard({ video, isTop }) {
  return (
    <div className={`card ${isTop ? 'crown' : ''}`}>
      {isTop && <div className="crown-badge">👑 Joya de la Corona</div>}
      <img
        src={video.thumbnail}
        alt={video.title}
        onError={(e) => {
          e.target.onerror = null;
          e.target.src = `https://placehold.co/300x200/282c34/61dafb?text=${encodeURIComponent(video.title.slice(0, 10))}`;
        }}
      />
      <div className="card-body">
        <h2>{video.title}</h2>
        <p className="author">📺 {video.author}</p>
        <p className="date">🕐 {video.publishedAt}</p>
        <div className="hype-bar">
          <span>🔥 Hype: {video.hype}</span>
        </div>
      </div>
    </div>
  );
}

export default VideoCard;