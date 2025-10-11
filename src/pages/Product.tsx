import { motion, AnimatePresence } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProductCard from "@/components/ProductCard";
import { Star } from "lucide-react";

const Product = () => {
  const { id } = useParams();
  // Gallery images (first one uses the uploaded reference)
  const images = [
    "/lovable-uploads/9391ab02-3932-4440-8bd6-19bfc8ec8778.png",
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
    "/placeholder.svg",
  ];
  const [active, setActive] = useState(0);
  const [size, setSize] = useState<string>("M");
  const title = "Men Round Neck Pure Cotton T‑shirt";
  const price = "$149.00";
  const related = Array.from({ length: 6 }).map((_, i) => ({
    id: String(i + 1),
    title: "Men Round Neck Pure Cotton T‑shirt",
    price: "$149.00",
    image: "/placeholder.svg",
  }));
  const sizes = ["S", "M", "L", "XL", "XXL"];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: "beforeChildren"
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.4, ease: "easeOut" as const } // <-- Fix here
    }
  };

  const tabContentVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 }
  };
  const MotionButton = motion(Button);
  return (
    <>
      <Helmet>
        <title>{title} | FOREVER. Store</title>
        <meta name="description" content={`Buy ${title} at FOREVER. Store. Premium quality at a great price.`} />
        <link rel="canonical" href={`/product/${id}`} />
      </Helmet>

      <motion.section
        className="container mx-auto px-4 py-10"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 md:grid-cols-[120px_1fr_1fr] gap-6 md:gap-10">
          {/* Thumbnails */}
          <motion.div
            className="order-2 md:order-1 flex md:flex-col gap-3 md:gap-4"
            variants={itemVariants}
          >
            {images.map((src, idx) => (
              <motion.button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                className={`relative overflow-hidden rounded-md border ${active === idx ? "ring-2 ring-ring" : ""}`}
                aria-label={`View image ${idx + 1}`}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <AspectRatio ratio={4 / 5}>
                  <img
                    src={src}
                    alt={`${title} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </AspectRatio>
              </motion.button>
            ))}
          </motion.div>

          {/* Main image */}
          <motion.div
            className="order-1 md:order-2"
            variants={itemVariants}
          >
            <motion.div
              className="rounded-md border overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              key={active}
            >
              <AspectRatio ratio={4 / 5}>
                <img
                  src={images[active]}
                  alt={`${title} - image ${active + 1}`}
                  className="h-full w-full object-cover"
                />
              </AspectRatio>
            </motion.div>
          </motion.div>

          {/* Details */}
          <motion.div
            className="order-3 space-y-4"
            variants={itemVariants}
          >
            <motion.h1
              className="text-2xl md:text-3xl font-bold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              {title}
            </motion.h1>

            <motion.div
              className="flex items-center gap-1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 text-primary fill-current" />
              ))}
              <span className="ml-2 text-sm text-muted-foreground">(122)</span>
            </motion.div>

            <motion.p
              className="text-xl font-semibold"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {price}
            </motion.p>

            <motion.div
              className="pt-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm mb-2">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {sizes.map((s) => (
                  <motion.div
                    key={s}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant={size === s ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSize(s)}
                      aria-pressed={size === s}
                    >
                      {s}
                    </Button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <MotionButton
                className="mt-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Add to Cart
              </MotionButton>
            </motion.div>

            <motion.div
              className="pt-4 border-t text-sm text-muted-foreground space-y-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <p>100% Original product.</p>
              <p>Cash on delivery is available on this product.</p>
              <p>Easy return and exchange policy within 7 days.</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Description / Reviews */}
      <section className="container mx-auto px-4">
        <Tabs defaultValue="desc" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="desc">Description</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (122)</TabsTrigger>
          </TabsList>

          <AnimatePresence mode="wait">
            <TabsContent key="desc" value="desc">
              <motion.div
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="mt-4 rounded-md border p-6 text-sm text-muted-foreground"
              >
                An e‑commerce website is an online platform that facilitates the buying and selling of products or services over the Internet. It serves as a virtual marketplace where businesses and individuals can showcase their products, interact with customers, and conduct transactions without the need for a physical presence.
              </motion.div>
            </TabsContent>

            <TabsContent key="reviews" value="reviews">
              <motion.div
                variants={tabContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ duration: 0.3 }}
                className="mt-4 rounded-md border p-6 text-sm text-muted-foreground"
              >
                No reviews yet. UI‑only demo.
              </motion.div>
            </TabsContent>
          </AnimatePresence>
        </Tabs>
      </section>

      {/* Related Products */}
      <motion.section
        className="container mx-auto px-4 py-14"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center mb-6">
          <motion.div
            className="flex items-center justify-center gap-4 mb-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <span className="h-px w-10 bg-border" />
            <h2 className="text-sm md:text-base tracking-wider uppercase text-foreground">
              Related <span className="font-semibold">Products</span>
            </h2>
            <span className="h-px w-10 bg-border" />
          </motion.div>
        </div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {related.map((p, index) => (
            <motion.div
              key={p.id}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <ProductCard {...p} />
            </motion.div>
          ))}
        </motion.div>
      </motion.section>
    </>
  );
};

export default Product;