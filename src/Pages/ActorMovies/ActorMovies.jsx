import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

import { fetchActorMovies, fetchActorDetails } from '../../Services/Index';
import { Card, CardTitle, CardImage, CardDescription, CardContent } from '../../Components/Card';
import './index.scss';

const ActorMovies = () => {
  const { actorId } = useParams();
  const [movies, setMovies] = useState([]);
  const [actor, setActor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchActorDetails(actorId).then((actorData) => {
      setActor(actorData);
      fetchActorMovies(actorId).then((movieData) => {
        setMovies(movieData.cast || []);
        setLoading(false);
      });
    });
  }, [actorId]);

  if (loading) {
    return <div>Loading Actor's Movies...</div>;
  }

  return (
    <div className="Home">
      <h2 className="actor-work-title">
        {actor ? actor.name : "Actor"}'s Filmography
      </h2>

      <div className="Card-mainContainer">
        {movies.length > 0 ? (
          movies.slice(0, 20).map((movie) => (
            <Card key={movie.id}>
              <Link to={`/moviedetails/${movie.id}`}>
                {movie.poster_path ? (
                  <CardImage
                    Image={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    Alt={movie.title}
                  />
                ) : (
                  <div className="image-loading-placeholder">
                    <span>Poster Loading...</span>
                  </div>
                )}
              </Link>
              <CardContent>
                <CardTitle title={movie.title} />
                <CardDescription
                  Description={movie.overview ? `${movie.overview.slice(0, 156)}...` : "No description available."}
                />
              </CardContent>
            </Card>
          ))
        ) : (
          <p className="no-movies-error">No movies found for this actor.</p>
        )}
      </div>
    </div>
  );
};

export default ActorMovies;