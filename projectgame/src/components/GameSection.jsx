import { useState } from "react";
import GameCard from "./GameCard";
import "../App.css";
function GameSection({ title, games = [], favorites, toggleFavorite, toggleWishlist, wishlist, compareGames, toggleCompare }) {
    const [selectedId, setSelectedId] = useState(null);

    // split into EXACTLY 5 rows
    const rows = [[], [], [], [], []];

    games.forEach((game, index) => {
        rows[index % 5].push(game);
    });

    return (
        <section style={{ padding: "32px" }}>
            <h2 style={{ color: "var(--felt-primary)", marginBottom: "20px" }}>
                {title}
            </h2>

            {rows.map((row, rowIndex) => (
                <div key={rowIndex} className="game-row">
                    {row.map((game) => (
                        <GameCard
                            game={game}

                            key={game.id}
                            title={game.title}
                            gameId={game.id}
                            image={game.thumbnail}
                            description={game.short_description}
                            genre={game.genre}
                            platform={game.platform}
                            publisher={game.publisher}
                            playUrl={game.game_url}
                            isSelected={selectedId === game.id}
                            onSelect={() => setSelectedId(game.id)}
                            isFavorite={favorites.some(
                                (item) => item.id === game.id)}
                            toggleFavorite={toggleFavorite}
                            toggleWishlist={toggleWishlist}
                            isWishlisted={wishlist.some(
                                (item) => item.id === game.id
                            )}
                            isCompared={
                                compareGames.some(
                                    (item) => item.id === game.id
                                )
                            }
                            toggleCompare={toggleCompare}
                        />
                    ))}
                </div>
            ))}
        </section>

    );
}

export default GameSection;