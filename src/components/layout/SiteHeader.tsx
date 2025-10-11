import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, User } from "lucide-react"; // ✅ Import the User icon
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "text-black font-semibold text-lg"
    : "text-gray-600 hover:text-black text-lg transition-colors";

const SiteHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // Close mobile menu automatically when resizing to desktop view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="font-semibold text-xl"
          aria-label="FOREVER. Home"
        >
          FOREVER.
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/collections" className={navLinkClass}>
            Collections
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-1">
          {/* ✅ Profile Icon Button */}
          <Button variant="ghost" size="icon" asChild>
            <Link to="/profile" aria-label="View user profile">
              <User className="h-5 w-5" />
            </Link>
          </Button>
          {/* Cart Button */}
          <Button variant="ghost" asChild>
            <Link to="/cart" aria-label="View cart">
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </Button>

          {/* Hamburger Menu Button */}
          <button
            onClick={toggleMenu}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
          >
            {!isMenuOpen ? (
              // Hamburger Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            ) : (
              // Close Icon
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Dark Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Full-Screen Sidebar */}
            <motion.aside
              id="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 right-0 h-full w-3/4 max-w-xs bg-white z-50 shadow-xl"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between p-5 border-b">
                <span className="font-semibold text-lg">FOREVER.</span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 rounded-lg hover:bg-gray-100"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-black"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Sidebar Nav Links */}
              <div className="flex flex-col px-6 py-6 space-y-5 bg-white">
                <NavLink
                  to="/"
                  end
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Home
                </NavLink>
                <NavLink
                  to="/collections"
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Collections
                </NavLink>
                <NavLink
                  to="/about"
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </NavLink>
                {/* ✅ Added Profile link to mobile menu */}
                <NavLink
                  to="/profile"
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </NavLink>
                <NavLink
                  to="/contact"
                  className={navLinkClass}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </NavLink>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default SiteHeader;