import React from 'react'
import {NavLink} from "react-router-dom"


const Card = ({item}) => {

  const { Poster, Title, imdbID } = item;


  const fallBackImage =
    "https://images.pexels.com/photos/3589903/pexels-photo-3589903.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=360&w=712";

  const finalPoster = imdbID === "tt18689424" ? fallBackImage : Poster;


  return (
    <div className="card">
      <img src={finalPoster} alt={Title} className="card-image" />
      <h3>{Title}</h3>
      <NavLink to={`/movie/${btoa(imdbID)}`}>
        <button className="watch-btn">Watch Now</button>
      </NavLink>
    </div>
  );
}

export default Card