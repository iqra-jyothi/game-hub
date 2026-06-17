import "../App.css";
import { TiPinOutline } from "react-icons/ti";
function GameCard({
    game,
    gameId,
    title,
    image,
    description,
    genre,
    platform,
    publisher,
    playUrl,
    isSelected,
    onSelect,
    toggleFavorite,
    isFavorite,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    isCompared
}) {
    // console.log(gameId, "hii")
    return (
        <div
            className={`game-card ${isSelected ? "selected" : ""}`}
            onClick={onSelect}
        >
            <div className="img-wrapper">
                <img src={image} alt={title} />
                <div className="overlay"></div>
            </div>

            <div className="content">
                <div style={{ display: "flex", justifyContent: "space-between" }}> <h3>{title}</h3>
                    < span onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(game)
                    }}>  {isFavorite ? "❤️" : "🤍"}</span>


                    <span
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleWishlist(game);
                        }}
                    >
                        {isWishlisted ? "📌" : < TiPinOutline />
                        }
                    </span>

                    <span
                        onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(game);
                        }}
                    >
                        {isCompared ? " ➖" : "⚖️"}
                    </span>
                </div>




                <p className="meta">
                    {genre || "Game"} • {platform || "PC"}
                </p>

                <p className="desc">
                    {description?.slice(0, 80)}...
                </p>

                <p className="publisher">
                    {publisher ? `By ${publisher}` : ""}
                </p>

                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        window.open(playUrl, "_blank");
                    }}
                >
                    ▶ Play Now
                </button>
            </div>
        </div>
    );
}

export default GameCard;