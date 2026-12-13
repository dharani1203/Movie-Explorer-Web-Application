import React from "react";
import "./index.scss";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__top">
        <h2>Film<span>Sphere</span>.</h2>
        <p>Discover trending, popular, and top-rated movies.</p>
      </div>

      <div className="footer__links">
        <a href="/home">Home</a>
        <a href="/popular">Popular</a>
        <a href="/top-rated">High Rated</a>
        <a href="/upcoming">Upcoming</a>
        <a href="/trending">Trending</a>
        <a href="/favorites">Favorites</a>
      </div>

      <div className="footer__social">
        <a href="#"><i className="fa-brands fa-facebook"></i> Facebook</a>
        <a href="#"><i className="fa-brands fa-twitter"></i> Twitter</a>
        <a href="#"><i className="fa-brands fa-instagram"></i> Instagram</a>
        <a href="#"><i className="fa-brands fa-youtube"></i> YouTube</a>
      </div>

      <div className="footer__bottom">
        {/* 💡 FIXED: Updated MovieDB text token string to say FilmSphere */}
        <p>© {new Date().getFullYear()} FilmSphere. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;