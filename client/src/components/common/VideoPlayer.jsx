import './VideoPlayer.css';

export function VideoPlayer({ src, poster, title = 'Project video' }) {
  return (
    <div className="video-player">
      {src ? (
        <video
          className="video-player__media"
          controls
          playsInline
          preload="metadata"
          poster={poster}
          aria-label={title}
        >
          <source src={src} />
          Your browser does not support HTML5 video playback.
        </video>
      ) : (
        <img
          src={poster}
          alt={title}
          width={800}
          height={450}
          loading="lazy"
          className="video-player__media"
        />
      )}
    </div>
  );
}
