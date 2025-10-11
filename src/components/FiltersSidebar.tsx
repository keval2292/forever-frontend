import ReactSlider from "react-slider";
import { X } from "lucide-react";
import "../App.css"; // Ensure you have this CSS file for styling

const CATEGORIES = ["Apparel", "Accessories", "Footwear", "Home Goods"];

const FiltersSidebar = ({
  filters,
  setFilters,
  clearFilters,
  priceRange,
  setPriceRange,
  priceLimits,
  sortBy,
  setSortBy,
  isModal = false,
  onClose = () => {},
}) => {
  const handleCategoryChange = (e) => {
    const { value, checked } = e.target;
    const currentCategories = filters.category;

    if (checked) {
      setFilters((prev) => ({ ...prev, category: [...currentCategories, value] }));
    } else {
      setFilters((prev) => ({
        ...prev,
        category: currentCategories.filter((cat) => cat !== value),
      }));
    }
  };

  const handleAvailabilityChange = (e) => {
    setFilters((prev) => ({ ...prev, availability: e.target.value }));
  };

  const handleSliderChange = (newRange) => {
    const sortedRange = [...newRange].sort((a, b) => a - b);
    setPriceRange(sortedRange);
  };

  const SidebarContent = () => (
    <>
      {/* Price Range */}
      <div className="py-4 border-t border-gray-200">
        <h3 className="font-semibold mb-2">Price Range</h3>
        <ReactSlider
          className="slider"
          thumbClassName="thumb"
          trackClassName="track"
          value={priceRange}
          onChange={handleSliderChange}
          min={priceLimits.min}
          max={priceLimits.max}
          ariaLabel={["Lower thumb", "Upper thumb"]}
          pearling
          step={1}
          minDistance={1}
        />
        <div className="flex justify-between text-sm text-gray-600 mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* Category */}
      <div className="py-4 border-t border-gray-200">
        <h3 className="font-semibold mb-3">Category</h3>
        <div className="space-y-2">
          {CATEGORIES.map((cat) => (
            <label key={cat} className="flex items-center">
              <input
                type="checkbox"
                value={cat}
                checked={filters.category.includes(cat)}
                onChange={handleCategoryChange}
                className="h-4 w-4 rounded border-gray-300 text-black focus:ring-black"
              />
              <span className="ml-2 text-sm text-gray-700">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Availability */}
      <div className="py-4 border-t border-gray-200">
        <h3 className="font-semibold mb-3">Availability</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="availability"
              value="in"
              checked={filters.availability === "in"}
              onChange={handleAvailabilityChange}
              className="h-4 w-4 border-gray-300 text-black focus:ring-black"
            />
            <span className="ml-2 text-sm text-gray-700">In Stock</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="availability"
              value="out"
              checked={filters.availability === "out"}
              onChange={handleAvailabilityChange}
              className="h-4 w-4 border-gray-300 text-black focus:ring-black"
            />
            <span className="ml-2 text-sm text-gray-700">Out of Stock</span>
          </label>
        </div>
      </div>

      {/* Sort By */}
      <div className="py-4 border-t border-gray-200">
        <h3 className="font-semibold mb-3">Sort By</h3>
        <div className="space-y-2">
          <label className="flex items-center">
            <input
              type="radio"
              name="sortBy"
              value="low-to-high"
              checked={sortBy === "low-to-high"}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-4 w-4 border-gray-300 text-black focus:ring-black"
            />
            <span className="ml-2 text-sm text-gray-700">Price: Low to High</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="sortBy"
              value="high-to-low"
              checked={sortBy === "high-to-low"}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-4 w-4 border-gray-300 text-black focus:ring-black"
            />
            <span className="ml-2 text-sm text-gray-700">Price: High to Low</span>
          </label>
        </div>
      </div>
    </>
  );

  // Modal view
  if (isModal) {
    return (
      <div className="flex flex-col h-full">
        <div className="flex justify-between items-center p-4 border-b sm:px-6">
          {/* Added same padding for title and button */}
          <h2 className="text-xl font-semibold sm:text-lg">Filters</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-gray-100 rounded-full sm:p-2"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-grow overflow-y-auto px-4 sm:px-6">
          <SidebarContent />
        </div>
        <div className="p-4 border-t flex gap-4 sm:px-6">
          <button
            onClick={clearFilters}
            className="w-full text-sm border border-gray-300 rounded py-2 hover:bg-gray-100"
          >
            Clear All
          </button>
          <button
            onClick={onClose}
            className="w-full text-sm bg-gray-900 text-white rounded py-2 hover:bg-gray-700"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  // Sidebar view
  return (
    <aside className="w-full md:w-64 md:mr-8 mb-8 md:mb-0">
      <div className="border border-gray-200 rounded p-4 sm:p-6">
        <div className="flex justify-between items-center mb-4 sm:mb-6">
          <h2 className="text-xl font-semibold sm:text-lg">Filters</h2>
          <button
            onClick={clearFilters}
            className="text-sm text-gray-500 hover:text-black transition-colors"
          >
            Clear
          </button>
        </div>
        <SidebarContent />
      </div>
    </aside>
  );
};

export default FiltersSidebar;
