// Hero.jsx

import { useEffect, useState } from "react";
import FeaturedSection from "./FeaturedSection";

const Hero = ({ tending }) => {
    // const featuredGame = tending?.results?.[0];
    // console.log(featuredGame, "ghfusjh");

    const [featured, setfetured] = useState(null)

    useEffect(() => {
        if (tending?.results?.length > 0) {
            setfetured(tending.results[0]);
        }
    }, [tending])
    useEffect(() => {
        if (!tending?.results?.length) return;

        const interval = setInterval(() => {
            const randomIndex = Math.floor(
                Math.random() * tending.results.length
            );

            setfetured(
                tending.results[randomIndex]
            );
        }, 5000); // use 5000 for testing

        return () => clearInterval(interval);
    }, [tending]);
    //    const featuredGame = tending?.results?.[0];
    return (
        <section
            style={{
                minHeight: "70vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "32px",
                gap: "32px",
            }}
        >
            {/* Left Content */}
            <div style={{ flex: 1 }}>
                <p
                    style={{
                        color: "var(--felt-secondary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.18em",
                        marginBottom: "8px",
                    }}
                >
                    Premium Nexus Gaming
                </p>

                <h1
                    style={{
                        fontSize: "4.5rem",
                        color: "var(--felt-primary)",
                        marginBottom: "16px",
                    }}
                >
                    Discover Legendary Games
                </h1>

                <p
                    style={{
                        color: "var(--felt-secondary)",
                        maxWidth: "600px",
                        marginBottom: "32px",
                    }}
                >
                    A modern gaming platform to explore free-to-play games, manage favorites,
                    compare titles, and create your ultimate gaming collection.
                </p>

                <button

                    onClick={(e) => {
                        e.stopPropagation();
                        window.open("https://www.freetogame.com/open/540", "_blank");
                    }}
                    style={{
                        backgroundColor: "var(--felt-tertiary)",
                        color: "var(--felt-primary)",
                        border: "none",
                        padding: "12px 20px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontWeight: "bold",
                    }}
                >
                    Explore Games
                </button>
            </div>

            {/* Right Content */}
            <div
                style={{
                    flex: 1,
                    height: "400px",
                    backgroundColor: "var(--felt-surface)",
                    borderRadius: "8px",
                    border: "1px solid var(--felt-secondary)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--felt-secondary)",
                    fontSize: "1.2rem",
                }}
            >
                {featured && (
                    <div
                        onClick={() =>
                            window.open(
                                `https://rawg.io/games/${featured.slug}`,
                                "_blank"
                            )
                        }
                        style={{
                            width: "100%",
                            cursor: "pointer",
                        }}
                    >
                        <img
                            src={featured.background_image}
                            alt={featured.name}
                            style={{
                                width: "100%",
                                height: "300px",
                                objectFit: "cover",
                                borderRadius: "8px",
                            }}
                        />

                        <h2
                            style={{
                                marginTop: "12px",
                                color: "var(--felt-primary)",
                            }}
                        >
                            {featured.name}
                        </h2>
                    </div>
                )}



            </div>
        </section>
    );
};

export default Hero;