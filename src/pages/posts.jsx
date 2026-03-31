import { Link } from "react-router-dom";
import useFetch from "../useFetch";
import { useFavorites } from "../FavoritesContext";
import "../App.css";

function Posts() {
  const { data: posts, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );

  const { addToFavorites, favorites } = useFavorites();

  if (loading) {
    return <h2 className="statusText">Loading...</h2>;
  }

  if (error) {
    return <h2 className="statusText">{error}</h2>;
  }

  return (
    <div className="pageContainer">
      <div className="topBar">
        <h1>All Posts</h1>

        <div className="cartSummary">
          <p>Favorites: {favorites.length}</p>
          <Link to="/favorites" className="detailsLink">
            Go to Favorites
          </Link>
        </div>
      </div>

      <div className="postsGrid">
        {posts.slice(0, 6).map((post) => (
          <div key={post.id} className="postCard">
            <h2>{post.title}</h2>
            <p>{post.body.slice(0, 80)}...</p>

            <div className="btnGroup">
              <button
                onClick={() => addToFavorites(post)}
                className="mainBtn"
              >
                Add to Favorites
              </button>

              <Link to={`/posts/${post.id}`} className="detailsLink">
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;