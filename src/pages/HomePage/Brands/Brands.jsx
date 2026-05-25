import React from "react";
import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import amazon from "../../../assets/brands/amazon.png";
import amazon_vector from "../../../assets/brands/amazon_vector.png";
import casio from "../../../assets/brands/casio.png";

const brandLogos = [
  amazon,
  amazon_vector,
  casio,
  amazon,
  amazon_vector,
  casio,
  amazon,
  amazon_vector,
  casio,
  amazon,
  amazon_vector,
  casio,
];

const Brands = () => {
  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className=" px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600">
            Trusted Partners
          </p>
          <h2 className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
            Brands That Work With Us
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
            We collaborate with reliable brands to deliver a premium logistics
            experience.
          </p>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white/80 px-4 py-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:px-6 sm:py-8 lg:px-8">
          <Swiper
            loop={true}
            speed={2500}
            spaceBetween={20}
            grabCursor={true}
            modules={[Autoplay]}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            breakpoints={{
              0: {
                slidesPerView: 2,
                spaceBetween: 16,
              },
              640: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 5,
                spaceBetween: 28,
              },
              1280: {
                slidesPerView: 6,
                spaceBetween: 30,
              },
            }}
          >
            {brandLogos.map((logo, index) => (
              <SwiperSlide key={index}>
                <div className="group flex h-28 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/80 px-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-200 hover:bg-white hover:shadow-lg sm:h-32">
                  <img
                    src={logo}
                    alt={`brand-logo-${index}`}
                    className="h-10 w-auto object-contain opacity-70 grayscale transition-all duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 sm:h-12 md:h-14"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Brands;