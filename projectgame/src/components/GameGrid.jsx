
import GameCard from "./GameCard";
import "../App.css";
const GameGrid = ({ games }) => {
    console.log(games, " present")
    return (
        <section
            style={{
                padding: "32px",
            }}
        >
            <div
                style={{
                    marginBottom: "24px",
                }}
            >
                <h2
                    style={{
                        color: "var(--felt-primary)",
                        fontSize: "2rem",
                        marginBottom: "8px",
                    }}
                >
                    Trending Games
                </h2>

                <p
                    style={{
                        color: "var(--felt-secondary)",
                    }}
                >
                    Discover the most popular games right now.
                </p>
            </div>

            <div className="game-row"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "24px",
                }}
            >

                {games.map((game) => (
                    <GameCard
                        key={game.id}
                        title={game.name}
                        category={game.genres?.[0]?.name || "Unknown"}
                        rating={game.rating}
                        image={game.background_image}
                    />
                ))}
            </div>
        </section>
    );
};

export default GameGrid;