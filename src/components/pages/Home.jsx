// import React from 'react'

// const Home = () => {
//   return (
//     <div>Home</div>
//   )
// }

// export default Home

import React from "react";
import { NavLink } from "react-router-dom";

const Home = () => {
  return (
    <section className="home">
      <div className="hero-section">
        <h1>Unlimited Movies, TV Shows & Entertainment</h1>

        <p>
          Discover thousands of movies from every genre. Search, explore and
          watch details of your favorite films anytime.
        </p>

        <NavLink to="/movie" className="explore-btn">
          Explore Movies
        </NavLink>
      </div>
    </section>
  );
};

export default Home;