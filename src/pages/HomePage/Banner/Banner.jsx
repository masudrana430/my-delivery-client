import React, { useState } from "react";
import { Carousel } from "react-responsive-carousel";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

import bannerImg1 from "../../../assets/banner2/Efficient parcel delivery in pastel city.png";
import bannerImg2 from "../../../assets/banner2/LIghtpre2.png";
import bannerImg3 from "../../../assets/banner2/LightPrem.png";

import "react-responsive-carousel/lib/styles/carousel.min.css";

const slides = [
  {
    image: bannerImg1,
    title: "Fast & Secure Delivery",
    subtitle: "Deliver your parcels on time with trusted premium service.",
    buttonText: "Book Now",
  },
  {
    image: bannerImg2,
    title: "On-Demand Pickup",
    subtitle: "Quick pickup, live tracking, and seamless parcel handling.",
    buttonText: "Get Started",
  },
  {
    image: bannerImg3,
    title: "Timely & Accurate Service",
    subtitle: "Reliable doorstep delivery designed for modern businesses.",
    buttonText: "Explore More",
  },
];

const textVariants = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -30 },
};

const Banner = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl">
        <Carousel
          autoPlay
          infiniteLoop
          interval={5000}
          transitionTime={900}
          swipeable
          emulateTouch
          showThumbs={false}
          showStatus={false}
          showIndicators={true}
          showArrows={true}
          selectedItem={activeIndex}
          onChange={(index) => setActiveIndex(index)}
        >
          {slides.map((slide, index) => (
            <div
              key={index}
              className="relative h-[260px] sm:h-[340px] md:h-[440px] lg:h-[540px] xl:h-[620px] bg-gradient-to-br from-slate-100 via-white to-cyan-50"
            >
              <div className="flex h-full w-full items-center justify-center p-4 sm:p-6 md:p-8 lg:p-10">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/55 via-slate-900/20 to-transparent" />
            </div>
          ))}
        </Carousel>

        <div className="pointer-events-none absolute inset-0 flex items-center">
          <div className="w-full px-5 sm:px-8 md:px-12 lg:px-16">
            <AnimatePresence mode="wait">
              <Motion.div
                key={activeIndex}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={textVariants}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="max-w-[90%] sm:max-w-xl md:max-w-2xl"
              >
                <Motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.6 }}
                  className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 sm:mb-3 sm:text-sm"
                >
                  Premium Delivery Service
                </Motion.p>

                <Motion.h2
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.7 }}
                  className="text-xl font-bold leading-tight text-white sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
                >
                  {slides[activeIndex].title}
                </Motion.h2>

                <Motion.p
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="mt-3 max-w-lg text-xs leading-relaxed text-slate-200 sm:mt-4 sm:text-sm md:text-base lg:text-lg"
                >
                  {slides[activeIndex].subtitle}
                </Motion.p>

                <Motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.7 }}
                  className="pointer-events-auto mt-4 flex flex-wrap gap-3 sm:mt-6"
                >
                  <Link
                    to="/services"
                    className="rounded-full bg-cyan-500 px-4 py-2 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-cyan-400 sm:px-6 sm:py-3 sm:text-base"
                  >
                    {slides[activeIndex].buttonText}
                  </Link>

                  <Link
                    to="/tracking"
                    className="rounded-full border border-white/40 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition hover:scale-105 hover:bg-white/20 sm:px-6 sm:py-3 sm:text-base"
                  >
                    Track Parcel
                  </Link>
                </Motion.div>
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;