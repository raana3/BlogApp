import { useParams, Link, useNavigate } from "react-router-dom";
import useFetch from "../useFetch";
import "../App.css";

function PostDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: post, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );

  if (loading) {
    return <h2 className="statusText">Loading...</h2>;
  }

  if (error) {
    return <h2 className="statusText">{error}</h2>;
  }

  return (
    <div className="pageContainer detailsWrapper">
      <div className="detailsCard">
        <h1>Post Details</h1>
        <h2>{post.title}</h2>
        <p>{post.body}</p>

        <div className="btnGroup">
          <button onClick={() => navigate("/")} className="backBtn">
            Back
          </button>

          <Link to="/favorites" className="detailsLink">
            Favorites
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PostDetails;