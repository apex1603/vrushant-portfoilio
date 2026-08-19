import React, { useRef, useState } from 'react';
import './VideoCard.css';

const VideoCard = ({ video }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [videoErr, setVideoErr] = useState(false);
  const [thumbErr, setThumbErr] = useState(false);

  const handlePlayClick = () => {
    setPlaying(true);
    // Give React one tick to mount the <video> element, then start playback
    setTimeout(() => videoRef.current?.play(), 50);
  };

  return (
    <div className="video-card">

      {/* ── Media area ─────────────────────────────────────────────────── */}
      <div className="video-card__media">

        {videoErr ? (
          /* Video failed to load */
          <div className="video-card__error">
            <span>⚠️</span>
            <p>Unable to load video</p>
          </div>

        ) : playing ? (
          /* ── Active player ───────────────────────────────────────────── */
          <video
            ref={videoRef}
            className="video-card__player"
            controls
            playsInline
            preload="metadata"
            onError={() => setVideoErr(true)}
          >
            {/* Cloudinary URL used directly — plays inside the page */}
            <source src={video.videoUrl} type="video/mp4" />
            <source src={video.videoUrl} />
            Your browser does not support the video element.
          </video>

        ) : (
          /* ── Thumbnail + play button ─────────────────────────────────── */
          <button
            className="video-card__poster"
            onClick={handlePlayClick}
            aria-label={`Play ${video.title}`}
          >
            {/* Custom Cloudinary thumbnail uploaded by the admin */}
            {!thumbErr ? (
              <img
                src={video.thumbnailUrl}
                alt={video.title}
                className="video-card__thumb"
                loading="lazy"
                onError={() => setThumbErr(true)}
              />
            ) : (
              /* Fallback: dark placeholder when thumbnail URL fails */
              <div className="video-card__thumb-fallback">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9A2.25 2.25 0 0013.5 5.25h-9A2.25 2.25 0 002.25 7.5v9A2.25 2.25 0 004.5 18.75z" />
                </svg>
              </div>
            )}

            {/* Play button overlay — always on top of thumbnail */}
            <div className="video-card__play-overlay">
              <span className="video-card__play-icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </div>
          </button>
        )}
      </div>

      {/* ── Info ───────────────────────────────────────────────────────── */}
      <div className="video-card__info">
        {video.categoryId?.name && (
          <span className="video-card__category">{video.categoryId.name}</span>
        )}
        <h3 className="video-card__title">{video.title}</h3>
        {video.description && (
          <p className="video-card__desc">{video.description}</p>
        )}
      </div>

    </div>
  );
};

export default VideoCard;
