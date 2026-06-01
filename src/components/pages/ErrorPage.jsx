// import React from 'react'
// import {useRouterError} from "react-router-dom"

// const ErrorPage = () => {

//   const error = useRouterError()

//   if(error.status === 404)

//   return (
//     <div>404 Error Page</div>
//   )
// }

// export default ErrorPage

import React from "react";
import { Link, useRouteError } from "react-router-dom";


const ErrorPage = () => {
  const error = useRouteError();

  return (
    <section className="error-page">
      <div className="error-box">
        <h1 className="error-code">{error?.status === "404"}</h1>

        <h2 className="error-title">Page Not Found</h2>

        <p className="error-text">
          Sorry, the page you are looking for does not exist.
        </p>

        <Link to="/" className="error-btn">
          Back To Home
        </Link>
      </div>
    </section>
  );
};

export default ErrorPage;