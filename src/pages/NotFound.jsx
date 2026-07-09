



import { Link } from "react-router-dom";
import "./NotFound.css"

function NotFound()
{
  return(
    <div className= "not-found">
      <h1>404</h1>
      <h2>Page not Found</h2>
      <p>The page you're looking for doesnt exist or been removed</p>
      <Link to="/" className="not-found-btn">Back to home</Link>
    </div>

  );
}
export default NotFound;