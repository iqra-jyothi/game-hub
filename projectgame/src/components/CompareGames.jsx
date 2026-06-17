function CompareGames({ compareGames, toggleCompare }) {
    if (compareGames.length === 0) return null;

    const [game1, game2] = compareGames;


    if (compareGames.length === 1) {
        return (
            <div style={{ padding: "20px" }}>
                <h2>⚖️ Compare Games</h2>

                <p>
                    Selected:
                    {compareGames[0].title}
                </p>

                <p>
                    Select one more game to compare.
                </p>
            </div>
        );
    }

    return (
        <section
            style={{
                padding: "32px",
                margin: "30px 0",
            }}
        >
            <h2
                style={{
                    textAlign: "center",
                    marginBottom: "30px",
                    color: "#fff",
                }}
            >
                ⚖️ Game Comparison
            </h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "30px",
                }}
            >
                {/* Game 1 */}
                <div className="game-card">
                    <img
                        src={game1.thumbnail}
                        alt={game1.title}
                        style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "cover",
                        }}
                    />

                    <div className="content">
                        <h2>{game1.title}</h2>

                        <p><strong>🎮 Genre:</strong> {game1.genre}</p>

                        <p><strong>💻 Platform:</strong> {game1.platform}</p>

                        <p><strong>🏢 Publisher:</strong> {game1.publisher}</p>

                        <p><strong>📅 Release:</strong> {game1.release_date}</p>

                        <button
                            onClick={() =>
                                window.open(game1.game_url, "_blank")
                            }
                        >
                            ▶ Play Now
                        </button>
                        <button
                            onClick={() => toggleCompare(game1)}
                        >
                            ❌ Remove
                        </button>
                    </div>
                </div>

                {/* Game 2 */}
                <div className="game-card">
                    <img
                        src={game2.thumbnail}
                        alt={game2.title}
                        style={{
                            width: "100%",
                            height: "220px",
                            objectFit: "cover",
                        }}
                    />

                    <div className="content">
                        <h2>{game2.title}</h2>

                        <p><strong>🎮 Genre:</strong> {game2.genre}</p>

                        <p><strong>💻 Platform:</strong> {game2.platform}</p>

                        <p><strong>🏢 Publisher:</strong> {game2.publisher}</p>

                        <p><strong>📅 Release:</strong> {game2.release_date}</p>

                        <button
                            onClick={() =>
                                window.open(game2.game_url, "_blank")
                            }
                        >
                            ▶ Play Now
                        </button>
                        <button
                            onClick={() => toggleCompare(game2)}
                        >
                            ❌ Remove
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CompareGames;