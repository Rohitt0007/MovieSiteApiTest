import React from 'react'
import { useLoaderData } from "react-router-dom";
import Card from "../UI/Card"
import Back from "../common/Back";


const Movie = () => {

  const movieApi = useLoaderData();

  return (
    <section className="movie-page">
      <Back className="back" />
      <ul className="movie-container">
        {movieApi?.Search?.map((item) => (
          <li key={item.imdbID}>
            <Card item={item} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Movie