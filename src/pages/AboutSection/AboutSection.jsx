import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  PackageCheck,
  ShieldCheck,
  Truck,
  MapPinned,
} from "lucide-react";
import Container from "../../Components/Container/Container";

const features = [
  {
    id: 1,
    icon: Truck,
    title: "Fast Delivery",
    description:
      "We deliver parcels quickly with an efficient logistics network and professional riders.",
  },
  {
    id: 2,
    icon: ShieldCheck,
    title: "Secure Handling",
    description:
      "Every parcel is handled with care to ensure safe and damage-free delivery.",
  },
  {
    id: 3,
    icon: MapPinned,
    title: "Live Tracking",
    description:
      "Track your parcel in real time from pickup to doorstep with full transparency.",
  },
  {
    id: 4,
    icon: PackageCheck,
    title: "Reliable Service",
    description:
      "Our premium process is built for consistency, trust, and customer satisfaction.",
  },
];

const AboutSection = () => {
  return (
    <Container>
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-cyan-50/40" />
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative  grid  items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <div>
          <Motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm"
          >
            About Us
          </Motion.span>

          <Motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true }}
            className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Delivering Trust, Speed, And Reliability
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            viewport={{ once: true }}
            className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
          >
            At <span className="font-semibold text-slate-900">myDelivery</span>,
            we make parcel delivery simple, fast, and dependable. Our mission is
            to connect customers and businesses with a premium logistics
            experience powered by smart tracking, secure handling, and timely
            service.
          </Motion.p>

          <Motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            viewport={{ once: true }}
            className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
          >
            Whether you are sending a single parcel or managing daily business
            shipments, our platform is designed to provide convenience,
            transparency, and complete peace of mind.
          </Motion.p>

          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            viewport={{ once: true }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/send-parcel"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
            >
              Send Parcel
            </Link>
          </Motion.div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="rounded-[26px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-sky-100 text-cyan-700">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </Motion.div>
            );
          })}
        </div>
      </div>
    </section>
    </Container>
  );
};

export default AboutSection;