import GameCard from "./GameCard";

function Favorites({ favorites, toggleFavorite }) {
    console.log(favorites, "favo")
    if (favorites.length === 0) {
        return (
            <section style={{ padding: "32px" }}>
                <h2 style={{ color: "var(--felt-primary)" }}>
                    ❤️ Favorite Games
                </h2>

                <p style={{ color: "var(--felt-secondary)" }}>
                    No favorite games yet.
                </p>
            </section>
        );
    }

    return (
        <section style={{ padding: "32px" }}>
            <h2
                style={{
                    color: "var(--felt-primary)",
                    marginBottom: "20px",
                }}
            >
                ❤️ Favorite Games
            </h2>

            <div className="game-row">
                {favorites.map((game) => (
                    <div
                        key={game.id}
                        style={{
                            width: "280px",
                            background: "#1e1e1e",
                            borderRadius: "12px",
                            overflow: "hidden",
                            margin: "10px",
                        }}
                    >
                        <img
                            src={game.thumbnail}
                            alt={game.title}
                            style={{
                                width: "100%",
                                height: "180px",
                                objectFit: "cover",
                            }}
                        />

                        <div style={{ padding: "12px" }}>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <h3>{game.title}</h3>

                                <span
                                    style={{
                                        cursor: "pointer",
                                        fontSize: "22px",
                                    }}
                                    onClick={() => {
                                        console.log(game.id + "game id")
                                        toggleFavorite(game)
                                    }}
                                >
                                    ❤️
                                </span>
                            </div>

                            <p>
                                {game.genre} • {game.platform}
                            </p>

                            <p>
                                {game.short_description?.slice(0, 80)}...
                            </p>

                            <p>
                                By {game.publisher}
                            </p>

                            <button
                                onClick={() =>
                                    window.open(game.game_url, "_blank")
                                }
                                style={{
                                    width: "100%",
                                    padding: "10px",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                }}
                            >
                                ▶ Play Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Favorites;