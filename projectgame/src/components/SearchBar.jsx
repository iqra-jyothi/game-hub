const SearchBar = ({ searchitem, setsearchitem, sortBy, setSortBy }) => {

    return (
        <section
            style={{
                padding: "32px",
                display: "flex",
                justifyContent: "center",
            }}
        >
            <input
                type="text"
                placeholder="Search games..."
                style={{
                    width: "100%",
                    maxWidth: "700px",
                    padding: "14px 18px",
                    border: "1px solid var(--felt-secondary)",
                    borderRadius: "50px",
                    backgroundColor: "var(--felt-surface)",
                    color: "var(--felt-primary)",
                    fontSize: "1rem",
                    outline: "none",
                }}
                onChange={(e) => { setsearchitem(e.target.value) }} />
            <select
                style={{
                    padding: "10px 16px",
                    backgroundColor: "var(--felt-surface)",
                    color: "var(--felt-primary)",
                    border: "1px solid var(--felt-secondary)",
                    borderRadius: "20px",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: "600",
                    outline: "none",
                    minWidth: "140px",
                    margin: "10px",
                    // width: "20px"
                    // height: "70px"
                }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
            >
                <option value="default">Default</option>
                <option value="az">A-Z</option>
                <option value="za">Z-A</option>
            </select>
        </section>
    );
};

export default SearchBar;