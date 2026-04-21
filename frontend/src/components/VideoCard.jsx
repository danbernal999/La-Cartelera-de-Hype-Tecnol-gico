function HypeBar({ hype, maxHype }) {
  const percentage = maxHype > 0 ? Math.min((hype / maxHype) * 100, 100) : 0;
  const getColor = () => {
    if (percentage >= 80) return '#ffd700';
    if (percentage >= 50) return '#ff9800';
    if (percentage >= 20) return '#61dafb';
    return '#6b7280';
  };

  return (
    <div className="hype-section">
      <div className="hype-header">
        <span className="hype-label">🔥 Nivel de Hype</span>
        <span className="hype-value" style={{ color: getColor() }}>{hype.toFixed(4)}</span>
      </div>
      <div className="hype-track">
        <div
          className="hype-fill"
          style={{ width: `${percentage}%`, background: getColor() }}
        />
      </div>
    </div>
  );
}

function VideoCard({ video, isTop, rank, maxHype, style }) {
  const fallbackSrc = `https://placehold.co/600x340/1a1a2e/61dafb?text=${encodeURIComponent(video.title.slice(0, 15))}`;

  if (isTop) {
    return (
      <article className="card card--crown" style={style}>
        <div className="crown-glow" />
        <div className="crown-badge">
          <span className="crown-icon">👑</span>
          <span>Joya de la Corona</span>
        </div>
        <div className="crown-rank">#1</div>
        <div className="card-media card-media--crown">
          <img
            src={video.thumbnail}
            alt={video.title}
            onError={(e) => { e.target.onerror = null; e.target.src = fallbackSrc; }}
          />
          <div className="card-media-overlay" />
        </div>
        <div className="card-body card-body--crown">
          <h2 className="card-title">{video.title}</h2>
          <div className="card-meta">
            <span className="card-author">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
              </svg>
              {video.author}
            </span>
            <span className="card-date">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
              </svg>
              {video.publishedAt}
            </span>
          </div>
          <HypeBar hype={video.hype} maxHype={maxHype} />
        </div>
      </article>
    );
  }

  return (
    <article className="card" style={style}>
      <div className="card-rank">#{rank}</div>
      <div className="card-media">
        <img
          src={video.thumbnail}
          alt={video.title}
          onError={(e) => { e.target.onerror = null; e.target.src = fallbackSrc; }}
        />
      </div>
      <div className="card-body">
        <h2 className="card-title">{video.title}</h2>
        <div className="card-meta">
          <span className="card-author">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
            {video.author}
          </span>
          <span className="card-date">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
            </svg>
            {video.publishedAt}
          </span>
        </div>
        <HypeBar hype={video.hype} maxHype={maxHype} />
      </div>
    </article>
  );
}

export default VideoCard;