import { Helmet } from "react-helmet-async";
import ProductCard from "@/components/ProductCard";
import Hero from "@/components/Hero";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Index = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false, 
    });
  }, []);

  const latest = Array.from({ length: 10 }).map((_, i) => ({
    id: String(i + 1),
    title: `Women Round Neck Cotton Top`,
    price: "$149",
    image: "/placeholder.svg",
  }));

  return (
    <>
      <Helmet>
        <title>FOREVER. Store | Shop the Latest</title>
        <meta name="description" content="Shop the latest products at FOREVER. Store. Discover quality items and enjoy a seamless shopping experience." />
        <link rel="canonical" href="/" />
      </Helmet>
      <main>
        {/* Hero Section */}
        <div data-aos="zoom-in">
          <Hero />
        </div>

        {/* Latest Collections */}
        <section className="container mx-auto px-4 py-14">
          <div className="text-center mb-6" data-aos="fade-up">
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className="h-px w-10 bg-border" />
              <h2 className="text-sm md:text-base tracking-wider uppercase text-foreground">
                Latest <span className="font-semibold">Collections</span>
              </h2>
              <span className="h-px w-10 bg-border" />
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {latest.map((p) => (
              <div key={p.id} data-aos="fade-up" data-aos-delay={`${Number(p.id) * 100}`}>
                <ProductCard {...p} />
              </div>
            ))}
          </div>
        </section>

        {/* Newsletter */}
        <section className="container mx-auto px-4 pb-16" data-aos="fade-up">
          <div className="text-center mb-6">
            <h3 className="text-xl md:text-2xl font-semibold">Subscribe now & get 20% off</h3>
            <p className="text-sm text-muted-foreground">Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          </div>
          <form className="mx-auto max-w-2xl flex gap-2">
            <Input placeholder="Enter your email" aria-label="Email address" />
            <Button type="button">Subscribe</Button>
          </form>
        </section>
      </main>
    </>
  );
};

export default Index;