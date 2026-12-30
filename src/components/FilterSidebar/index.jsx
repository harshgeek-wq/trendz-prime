import React from "react";
import "./index.css";

const FilterSidebar = (props) => {
  const {
    activeCategory,
    updateActiveCategory,
    filterByCategory,
    ratingOptions,
    activeRating,
    updateActiveRating,
    search,
    updateSearch,
    resetFilters,
  } = props;
  const selectActiveRating = (event) => {
    updateActiveRating(event.target.id);
  };
  const selectSearch = (event) => {
    updateSearch(event.target.value);
  };

  const selectActiveCategory = (event) => {
    console.log("category clicked....");

    updateActiveCategory(event.target.id);
  };

  const clearFilter = () => {
    resetFilters();
  };
  return (
    <div className="sidebar">
      <input
        type="text"
        placeholder="Search product..."
        className="search"
        value={search}
        onChange={selectSearch}
      />

      <h3>CATEGORY</h3>

      <div>
        {filterByCategory.map((eachobj) => (
          <p
            onClick={selectActiveCategory}
            id={eachobj.id}
            key={eachobj.id}
            className={activeCategory == eachobj.id ? "active-text" : ""}
          >
            {eachobj.displayText}
          </p>
        ))}
      </div>
      <h3>RATING</h3>

      <div>
        {ratingOptions.map((eachobj) => (
          <p
            onClick={selectActiveRating}
            key={eachobj.id}
            id={eachobj.id}
            className={activeRating == eachobj.id ? "active-text" : ""}
          >
            {eachobj.displayText}
          </p>
        ))}
      </div>
      <button className="clearBtn" onClick={clearFilter}>
        Clear Filters
      </button>
    </div>
  );
};

export default FilterSidebar;
