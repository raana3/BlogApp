import { Link } from "react-router-dom";
import { useFavorites } from "../FavoritesContext";
import "../App.css";

function Favorites() {
  const { favorites, removeFromFavorites } = useFavorites();

  return (
    <div className="pageContainer">
      <h1>Favorite Posts</h1>

      <Link to="/" className="backLink">
        ← Back to Posts
      </Link>

      {favorites.length === 0 ? (
        <p className="statusText">No favorite posts yet.</p>
      ) : (
        <div className="postsGrid">
          {favorites.map((post) => (
            <div key={post.id} className="postCard">
              <h2>{post.title}</h2>
              <p>{post.body.slice(0, 80)}...</p>

              <div className="btnGroup">
                <Link to={`/posts/${post.id}`} className="detailsLink">
                  View Details
                </Link>

                <button
                  onClick={() => removeFromFavorites(post.id)}
                  className="removeBtn"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;