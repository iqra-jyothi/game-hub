function Wishlist({ wishlist, toggleWishlist }) {



  if (wishlist.length === 0) {
    return (
      <section style={{ padding: "32px" }}>
        <h2 style={{ color: "var(--felt-primary)" }}>
          ❤️ Whishlist Games
        </h2>

        <p style={{ color: "var(--felt-secondary)" }}>
          No whishlist games yet.
        </p>
      </section>
    );
  }
  return (

    <div style={{
      padding: "20px",
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
    }}>

      <br />
      {wishlist.map((game) => (
        <div style={{
          width: "250px",
          background: "#0f172a",
          borderRadius: "12px",
          padding: "15px",
          color: "white",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
          key={game.id}>
          <img
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
            src={game.thumbnail}

          />

          <h3>{game.title}</h3>

          <p>{game.genre}</p>

          <button
            onClick={() =>
              toggleWishlist(game)
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>

  );
}
export default Wishlist