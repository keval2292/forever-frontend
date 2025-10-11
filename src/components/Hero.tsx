import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section aria-labelledby="hero-title" className="container mx-auto px-4 pt-10">
      <div className="border bg-background">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: copy */}
          <div className="flex items-center">
            <div className="p-10 md:p-14">
              <p className="text-sm tracking-wider text-muted-foreground mb-2">OUR BESTSELLERS</p>
              <h1 id="hero-title" className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Latest Arrivals
              </h1>
              <Link to="/collections" className="story-link text-sm font-medium">
                SHOP NOW
              </Link>
            </div>
          </div>
          {/* Right: image area */}
          <div className="relative min-h-[260px] md:min-h-[420px] bg-accent">
            <img
              src="/placeholder.svg"
              alt="Editorial fashion portrait representing collection highlight"
              className="absolute bottom-0 right-0 h-[85%] md:h-[95%] w-auto object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
