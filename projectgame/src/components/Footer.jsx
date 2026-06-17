import "../App.css";

function Footer() {
    return (
        <footer
            style={{
                // background: "#111",
                color: "#fff",
                padding: "40px 20px",
                marginTop: "50px",
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: "30px",
                }}
            >
                {/* Logo */}
                <div>
                    <h2>🎮 Nexus Gaming</h2>
                    <p>
                        Discover, compare, wishlist and explore
                        the best free-to-play games.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3>Quick Links</h3>

                    <p>🏠 Home</p>
                    <p>❤️ Favorites</p>
                    <p>📌 pin</p>
                    <p>⚖️ Compare Games</p>
                </div>

                {/* Categories */}
                <div>
                    <h3>Categories</h3>

                    <p>🎯 Shooter</p>
                    <p>🧙 RPG</p>
                    <p>⚔️ MMORPG</p>
                    <p>🏎️ Racing</p>
                </div>

                {/* Social */}
                <div>
                    <h3>Connect</h3>

                    <p>
                        📧{" "}
                        <a
                            href="mailto:ranidviravidavi4@gmail.com"
                            style={{
                                color: "#fff",
                                textDecoration: "none",
                            }}
                        >
                            ranidviravidavi4@gmail.com
                        </a>
                    </p>

                    <p>
                        🐙{" "}
                        <a
                            href="https://github.com/iqra-jyothi"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                color: "#fff",
                                textDecoration: "none",
                            }}
                        >
                            GitHub
                        </a>
                    </p>

                    <p>
                        💼{" "}
                        <a
                            href="https://linkedin.com/in/jyothikumari124"
                            target="_blank"
                            rel="noreferrer"
                            style={{
                                color: "#fff",
                                textDecoration: "none",
                            }}
                        >
                            LinkedIn
                        </a>
                    </p>
                </div>
            </div>

            <hr
                style={{
                    margin: "30px 0",
                    borderColor: "#333",
                }}
            />

            <p
                style={{
                    textAlign: "center",
                    color: "#aaa",
                }}
            >
                © 2026 Game Vault. Built with React.
            </p>
        </footer>
    );
}

export default Footer;