function FeaturedSection({ tending }) {
    if (!tending) return null;

    return (
        <section
            style={{
                padding: "32px",
            }}
        >
            <h2
                style={{
                    color: "var(--felt-primary)",
                    marginBottom: "20px",
                }}
            >
                🔥 Today's Featured Game
            </h2>

            <div
                style={{
                    backgroundColor: "var(--felt-surface)",
                    border: "1px solid var(--felt-secondary)",
                    borderRadius: "8px",
                    overflow: "hidden",
                }}
            >
                <img
                    src={tending.background_image}
                    alt={tending.name}
                    style={{
                        width: "100%",
                        height: "400px",
                        objectFit: "cover",
                        cursor: "pointer",
                    }}
                />

                <div
                    style={{
                        padding: "20px",
                    }}
                >
                    <h2>{tending.name}</h2>

                    <p>
                        ⭐ {tending.rating}
                    </p>

                    <p>
                        {tending.genres?.map((genre) => genre.name).join(", ")}
                    </p>
                </div>
            </div>
        </section>
    );
}

export default FeaturedSection;