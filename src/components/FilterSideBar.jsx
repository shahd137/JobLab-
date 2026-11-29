function FilterSidebar({
  selectedCategory,
  setSelectedCategory,
  selectedType,
  setSelectedType
}) {
  const categories = [
    "All",
    "Technology",
    "Design",
    "Marketing",
    "Business",
    "Data"
  ];
  const types = [
    "All",
    "Full-time",
    "Part-time",
    "Internship"
  ];
  return (
    <aside className="jh-sidebar">
      <div className="jh-filter-section">
        <h3>Job Category</h3>
        {categories.map((category) => (
          <label key={category} className="jh-filter-option">
            <input
              type="radio" name="category" checked={selectedCategory === category} onChange={() => setSelectedCategory(category)}
            />
            {category}
          </label>
        ))}
      </div>
      <div className="jh-filter-section">
        <h3>Employment Type</h3>
        {types.map((type) => (
          <label key={type} className="jh-filter-option">
            <input
              type="radio" name="type" checked={selectedType === type} onChange={() => setSelectedType(type)}
            />
            {type}
          </label>
        ))}
      </div>
      <button
        className="jh-clear-button"
        onClick={() => {
          setSelectedCategory("All");
          setSelectedType("All");
        }}
      >
        Clear filters
      </button>
    </aside>
  );
}
export default FilterSidebar;