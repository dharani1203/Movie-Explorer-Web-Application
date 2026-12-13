import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { fetchMovieDetails, fetchMovieTrailer, fetchMovieCast } from '../../Services/Index';
import YouTube from 'react-youtube';

import { formatDate } from '../../utils/dateFormatter'
import useModel from '../../Hooks/usemodel'
import './index.scss'

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [trailer, setTrailer] = useState({});
  const [cast, setCast] = useState([]);

  const { isOpen, handleOpen, handleClose } = useModel();

  useEffect(() => {
    fetchMovieDetails(id).then((data) => {
      setMovie(data);
      setLoading(false);
    });
    fetchMovieTrailer(id).then((data) => {
      setTrailer(data)
    });
    fetchMovieCast(id).then((data) => {
      setCast(data.cast || []);
    });
  }, [id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  const backdropUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;
  const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

  const youtubeVideo = trailer.results?.find(video => video.site === "YouTube" && video.type === "Trailer");
  const videoKey = youtubeVideo ? youtubeVideo.key : null;

  const opts = {
    height: '100%',
    width: '100%',
    playerVars: {
      autoplay: 1,
    },
  };

  return (
    <div className="movie-details-page">
      <div
        className="movie-backdrop"
        style={{ backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), #141414), url(${backdropUrl})` }}
      >
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
      <div className="movie-details-container">
        <div className="movie-poster-side">
          <img src={posterUrl} alt={movie.title} className="details-poster" />
        </div>

        <div className="movie-info-side">
          <h1 className="movie-title">
            {movie.title} <span className="movie-year">({new Date(movie.release_date).getFullYear()})</span>
          </h1>

          {movie.tagline && <p className="movie-tagline">"{movie.tagline}"</p>}

          <div className="movie-meta">
            <span className="meta-rating">⭐ {movie.vote_average?.toFixed(1)}/10</span>
            <span className="meta-runtime">{movie.runtime} mins</span>
            <span className="meta-date">{formatDate(movie.release_date)}</span>
          </div>

          <div className="movie-genres">
            {movie.genres?.map((genre) => (
              <span key={genre.id} className="genre-badge">{genre.name}</span>
            ))}
          </div>

          {videoKey && (
            <button className="watch-trailer-btn" onClick={handleOpen}>
              ▶ Watch Trailer
            </button>
          )}

          <div className="movie-overview-section">
            <h3>Overview</h3>
            <p className="movie-overview">{movie.overview}</p>
          </div>
          <div className="movie-cast-section">
  <h3>Cast</h3>
  <div className="cast-container">
    {cast.slice(0, 5).map((actor) => (
      <Link to={`/actor/${actor.id}`} key={actor.id} className="cast-card-link" style={{ textDecoration: 'none' }}>
        <div className="cast-card">
          {actor.profile_path ? (
            <img src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`} alt={actor.name} />
          ) : (
            <div className="no-profile">No Image</div>
          )}
          <p className="actor-name">{actor.name}</p>
          <p className="character-name">{actor.character}</p>
        </div>
      </Link>
    ))}
  </div>
</div>

          <div className="movie-extra-details">
            <div>
              <strong>Status:</strong> {movie.status}
            </div>
            <div>
              <strong>Budget:</strong> ${movie.budget?.toLocaleString()}
            </div>
            <div>
              <strong>Revenue:</strong> ${movie.revenue?.toLocaleString()}
            </div>
          </div>
        </div>
      </div>

      {isOpen && videoKey && (
        <div className="trailer-modal-overlay">
          <div className="trailer-modal-content">
            <button className="modal-close-btn" onClick={handleClose}>×</button>
            <YouTube
              videoId={videoKey}
              opts={opts}
              className="trailer-iframe"
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default MovieDetails;