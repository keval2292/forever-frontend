import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const aboutRef = useRef(null);
  const whyChooseRef = useRef(null);
  const subscribeRef = useRef(null);
  
  const aboutInView = useInView(aboutRef, { once: true, amount: 0.3 });
  const whyChooseInView = useInView(whyChooseRef, { once: true, amount: 0.2 });
  const subscribeInView = useInView(subscribeRef, { once: true, amount: 0.3 });

  // Fix: Use type assertion for ease values or valid ease string literals
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut" as const  // Use 'as const' assertion
      } 
    }
  };

  const staggerContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Fix: Use proper hover variant structure
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut" as const 
      } 
    },
    hover: { 
      y: -8, 
      transition: { 
        duration: 0.3, 
        ease: "easeOut" as const 
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>About Us | FOREVER. Store</title>
        <meta name="description" content="Learn about FOREVER. Store's mission and values." />
        <link rel="canonical" href="/about" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* About Us Section */}
        <section ref={aboutRef} className="container mx-auto px-4 py-16 lg:py-24">
          <motion.div
            initial="hidden"
            animate={aboutInView ? "visible" : "hidden"}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-light text-gray-800 tracking-wide">
              ABOUT <span className="font-medium">US</span>
            </h1>
            <div className="w-16 h-0.5 bg-gray-400 mx-auto mt-4"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Image */}
            <motion.div
              initial="hidden"
              animate={aboutInView ? "visible" : "hidden"}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    duration: 0.6, 
                    ease: "easeOut" as const,
                    delay: 0.2 
                  } 
                }
              }}
              className="order-2 lg:order-1"
            >
              <div className="relative">
                <img
                  src="https://placehold.co/500x600"
                  alt="Fashion collection featuring clothing and accessories"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </motion.div>

            {/* Text Content */}
            <motion.div
              initial="hidden"
              animate={aboutInView ? "visible" : "hidden"}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { 
                  opacity: 1, 
                  y: 0, 
                  transition: { 
                    duration: 0.6, 
                    ease: "easeOut" as const,
                    delay: 0.4 
                  } 
                }
              }}
              className="order-1 lg:order-2 space-y-6"
            >
              <p className="text-gray-600 leading-relaxed text-lg">
                Forever Was Born Out Of A Passion For Innovation And A Desire To Revolutionize The Way 
                People Shop Online. Our Journey Began With A Simple Idea: To Provide A Platform Where 
                Customers Can Easily Discover, Explore, And Purchase A Wide Range Of Products From 
                The Comfort Of Their Homes.
              </p>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                Since Our Inception, We've Worked Tirelessly To Curate A Diverse Selection Of High-
                Quality Products From Came To Every Taste And Preference. From Fashion And Beauty, To 
                Electronics And Home Essentials, We Offer An Extensive Collection Sourced From Trusted 
                Brands And Suppliers.
              </p>
              
              <p className="text-gray-600 leading-relaxed text-lg">
                Our Mission At Forever Is To Empower Customers With Choice, Convenience, And 
                Confidence. We're Dedicated To Providing A Seamless Shopping Experience That Exceeds 
                Expectations, From Browsing And Ordering To Delivery And Beyond.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section ref={whyChooseRef} className="bg-gray-50 py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              animate={whyChooseInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-center mb-16"
            >
              <h2 className="text-3xl lg:text-4xl font-light text-gray-800 tracking-wide">
                WHY <span className="font-medium">CHOOSE US</span>
              </h2>
              <div className="w-16 h-0.5 bg-gray-400 mx-auto mt-4"></div>
            </motion.div>

            <motion.div
              initial="hidden"
              animate={whyChooseInView ? "visible" : "hidden"}
              variants={staggerContainer}
              className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            >
              {/* Quality Assurance Card */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                className="bg-white p-8 rounded-lg shadow-md text-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">QUALITY ASSURANCE</h3>
                <p className="text-gray-600 leading-relaxed">
                  We Meticulously Select And Vet Each Product To Ensure It Meets Our Stringent Quality Standards.
                </p>
              </motion.div>

              {/* Convenience Card */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                className="bg-white p-8 rounded-lg shadow-md text-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">CONVENIENCE</h3>
                <p className="text-gray-600 leading-relaxed">
                  With Our User-Friendly Interface And Hassle-Free Ordering Process, Shopping Has Never Been Easier.
                </p>
              </motion.div>

              {/* Customer Service Card */}
              <motion.div
                variants={cardVariants}
                whileHover="hover"
                className="bg-white p-8 rounded-lg shadow-md text-center cursor-pointer"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">EXCEPTIONAL CUSTOMER SERVICE</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our Team Of Dedicated Professionals Is Here To Assist You The Way, Ensuring Your Satisfaction Is Our Top Priority.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section ref={subscribeRef} className="py-16 lg:py-24 bg-white">
          <div className="container mx-auto px-4">
            <motion.div
              initial="hidden"
              animate={subscribeInView ? "visible" : "hidden"}
              variants={staggerContainer}
              className="text-center max-w-2xl mx-auto"
            >
              <motion.h2
                variants={fadeInUp}
                className="text-3xl lg:text-4xl font-light text-gray-800 mb-4"
              >
                Subscribe now & get 20% off
              </motion.h2>
              
              <motion.p
                variants={fadeInUp}
                className="text-gray-600 mb-8 text-lg"
              >
                Lorem ipsum is simply dummy text of the printing and typesetting industry.
              </motion.p>
              
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Your email id"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent text-center sm:text-left"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-black text-white px-8 py-3 rounded-md font-medium tracking-wide hover:bg-gray-800 transition-colors duration-200"
                >
                  SUBSCRIBE
                </motion.button>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default About;
