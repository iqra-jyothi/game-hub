const categories = [
    "All",
    "Action",
    "Adventure",
    "RPG",
    "Shooter",
    "Sports",
    "Strategy",
];

const CategoryFilter = ({ selectedCategory, setSelectedCategory }) => {
    return (
        <section
            className="category-bar"
        >
            {categories.map((category) => (
                <button onClick={() => { setSelectedCategory(category) }}
                    key={category}
                    className="category-btn"
                >
                    {category}
                </button>
            ))}
        </section>
    );
};

export default CategoryFilter;