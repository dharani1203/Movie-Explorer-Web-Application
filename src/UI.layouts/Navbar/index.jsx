import React, { useContext, useState, useEffect } from "react";
import { SearchContext } from "../../Context/SearchContext";
import { useNavigate } from "react-router-dom";
import "./index.scss";

const Navbar = () => {
  const [inputValue, setInputValue ] = useState("");
  const {searchQuery, setSearchQuery} = useContext(SearchContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("isDarkMode");
    return savedTheme !== null ? JSON.parse(savedTheme) : true;
  });

  useEffect(() => {
    localStorage.setItem("isDarkMode", JSON.stringify(isDarkMode));
    
    if (isDarkMode) {
      document.body.classList.remove("light-mode");
    } else {
      document.body.classList.add("light-mode");
    }
  }, [isDarkMode]);

  const handleSearch = () => {
    setSearchQuery(inputValue.trim())
  }

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar__logo">
        Film<span>Sphere</span>.
      </div>

      <ul className="navbar__links">
        <li><a href="/home">Home</a></li>
        <li><a href="/popular">Popular</a></li>
        <li><a href="/top-rated">High Rated</a></li>
        <li><a href="/upcoming">Upcoming</a></li>
        <li><a href="/trending">Trending</a></li>
        <li><a href="/favorites">Favorites</a></li>
      </ul>

      <div className="navbar__right-container">
        <div className="navbar__search">
          <input
            type="text"
            placeholder="Search movies..."
            value = {inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
          />
          <button onClick = {handleSearch}> Search </button>
        </div>
        
        <div className="navbar__menu-container">
          <button className="navbar__menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            Menu ▾
          </button>

          {isMenuOpen && (
            <div className="navbar__dropdown">
              <div className="dropdown-item" onClick={() => setIsDarkMode(!isDarkMode)}>
                {isDarkMode ? "Light Mode" : "Dark Mode"}
              </div>
              <hr className="dropdown-divider" />
              <div className="dropdown-item logout-action" onClick={handleLogout}>
                Logout
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;