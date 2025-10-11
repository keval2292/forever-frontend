import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const contactRef = useRef(null);
  const subscribeRef = useRef(null);
  
  const contactInView = useInView(contactRef, { once: true, amount: 0.3 });
  const subscribeInView = useInView(subscribeRef, { once: true, amount: 0.3 });

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.6, 
        ease: "easeOut" as const 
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

  return (
    <>
      <Helmet>
        <title>Contact Us | FOREVER. Store</title>
        <meta name="description" content="Get in touch with FOREVER. Store. We'd love to hear from you." />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <div className="min-h-screen bg-white">
        {/* Contact Us Section */}
        <section ref={contactRef} className="container mx-auto px-4 py-16 lg:py-24">
          <motion.div
            initial="hidden"
            animate={contactInView ? "visible" : "hidden"}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-light text-gray-800 tracking-wide">
              CONTACT <span className="font-medium">US</span>
            </h1>
            <div className="w-16 h-0.5 bg-gray-400 mx-auto mt-4"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
            {/* Image */}
            <motion.div
              initial="hidden"
              animate={contactInView ? "visible" : "hidden"}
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
                  src="https://placehold.co/600x700"
                  alt="Modern workspace with laptop, plant, and coffee cup"
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </motion.div>

            {/* Contact Information & Form */}
            <motion.div
              initial="hidden"
              animate={contactInView ? "visible" : "hidden"}
              variants={staggerContainer}
              className="order-1 lg:order-2 space-y-8"
            >
              {/* Store Information */}
              <motion.div variants={fadeInUp} className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-800 mb-4">OUR STORE</h2>
                  <div className="space-y-2 text-gray-600">
                    <p>54709 Willms Station</p>
                    <p>Suite 350, Washington, USA</p>
                  </div>
                </div>
                
                <div className="space-y-2 text-gray-600">
                  <p>Tel: (415) 555-0132</p>
                  <p>Email: greatstackdev@gmail.com</p>
                </div>
              </motion.div>

              {/* Careers Section */}
              <motion.div variants={fadeInUp} className="space-y-4">
                <h2 className="text-xl font-semibold text-gray-800">CAREERS AT FOREVER</h2>
                <p className="text-gray-600">Learn more about our teams and job openings.</p>
                <Button 
                  variant="outline" 
                  className="border-gray-300 text-gray-700 hover:bg-gray-50"
                >
                  Explore Jobs
                </Button>
              </motion.div>

              {/* Contact Form */}
              <motion.div variants={fadeInUp}>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-gray-700">Name</Label>
                    <Input 
                      id="contact-name" 
                      placeholder="Your name" 
                      className="border-gray-300 focus:border-gray-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-gray-700">Email</Label>
                    <Input 
                      id="contact-email" 
                      type="email" 
                      placeholder="you@example.com" 
                      className="border-gray-300 focus:border-gray-500"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="contact-message" className="text-gray-700">Message</Label>
                    <Textarea 
                      id="contact-message" 
                      placeholder="How can we help?" 
                      className="border-gray-300 focus:border-gray-500 min-h-[120px]"
                    />
                  </div>
                  
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      type="submit" 
                      className="bg-black text-white hover:bg-gray-800 px-8"
                    >
                      Send Message
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Subscribe Section */}
        <section ref={subscribeRef} className="py-16 lg:py-24 bg-gray-50">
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
                <Input
                  type="email"
                  placeholder="Enter your email id"
                  className="flex-1 px-4 py-3 border-gray-300 focus:border-gray-500 text-center sm:text-left"
                />
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="bg-black text-white px-8 py-3 font-medium tracking-wide hover:bg-gray-800">
                    SUBSCRIBE
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Contact;
