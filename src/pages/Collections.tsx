import { Helmet } from "react-helmet-async";
import ProductCard from "@/components/ProductCard";
import FiltersSidebar from "@/components/FiltersSidebar";
import { useState, useMemo } from "react";
import { products as productList } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { Filter } from "lucide-react";

const Collections = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  const [filters, setFilters] = useState({
    category: [],
    availability: "",
  });

  const priceLimits = useMemo(() => {
    if (productList.length === 0) return { min: 0, max: 1000 };
    const prices = productList.map((p) => p.price);
    return {
      min: Math.floor(Math.min(...prices)),
      max: Math.ceil(Math.max(...prices)),
    };
  }, []);

  const [priceRange, setPriceRange] = useState([
    priceLimits.min,
    priceLimits.max,
  ]);

  const [sortBy, setSortBy] = useState("low-to-high");

  const clearFilters = () => {
    setFilters({ category: [], availability: "" });
    setPriceRange([priceLimits.min, priceLimits.max]);
    setSortBy("low-to-high");
  };

  const filteredProducts = useMemo(() => {
    let result = productList.filter((product) => {
      const categoryMatch =
        filters.category.length === 0 ||
        filters.category.includes(product.category);

      const availabilityMatch =
        filters.availability === ""
          ? true
          : filters.availability === "in"
            ? product.inStock
            : !product.inStock;

      const priceMatch =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      return categoryMatch && availabilityMatch && priceMatch;
    });

    if (sortBy === "low-to-high") {
      result = result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-to-low") {
      result = result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [filters, sortBy, priceRange]);

  return (
    <>
      <Helmet>
        <title>Collections | FOREVER. Store</title>
        <meta
          name="description"
          content="Browse all collections at FOREVER. Store. Discover high-quality products across categories."
        />
        <link rel="canonical" href="/collections" />
      </Helmet>

      <motion.section
        className="container mx-auto px-4 py-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Centered Header */}
        <motion.div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-center text-center sm:text-center mb-6 sm:mb-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {/* Title */}
          <div>
            <h1 className="text-3xl font-bold mb-2">
              All <span className="text-gray-500 font-normal">Collections</span>
            </h1>
            <div className="w-16 h-0.5 bg-gray-400 mx-auto mt-2"></div>
          </div>

          {/* Filters Button */}
          <button
            onClick={() => setIsFiltersOpen(true)}
            className="flex items-center gap-2 border border-gray-300 rounded px-4 py-2 text-sm hover:bg-gray-100 transition sm:mt-0 mt-4 sm:ml-6 ml-auto sm:hidden"
          >
            <Filter size={16} />
            <span>Filters</span>
          </button>
        </motion.div>


        {/* Main Content */}
        <div className="flex flex-col md:flex-row">
          {/* Sidebar */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FiltersSidebar
              filters={filters}
              setFilters={setFilters}
              clearFilters={clearFilters}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              priceLimits={priceLimits}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
          </motion.div>

          {/* Products */}
          <motion.div
            className="flex-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <AnimatePresence mode="wait">
                  {filteredProducts.map((p) => (
                    <motion.div
                      key={p.id}
                      layout
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 40 }}
                      transition={{ duration: 0.4 }}
                    >
                      <ProductCard {...p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <motion.p
                className="text-gray-500 text-center md:text-left py-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                No products found matching your criteria.
              </motion.p>
            )}
          </motion.div>
        </div>
      </motion.section>

      {/* Mobile Filter Modal */}
      <AnimatePresence>
        {isFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setIsFiltersOpen(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-0 left-0 h-full w-full max-w-xs bg-white shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <FiltersSidebar
                isModal={true}
                onClose={() => setIsFiltersOpen(false)}
                filters={filters}
                setFilters={setFilters}
                clearFilters={clearFilters}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                priceLimits={priceLimits}
                sortBy={sortBy}
                setSortBy={setSortBy}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Collections;
