import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Box,
  Clock3,
  MapPinned,
  ShieldCheck,
  Truck,
  WalletCards,
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: Truck,
    title: "Same Day Delivery",
    description:
      "Fast and dependable same-day parcel movement for urgent personal and business shipments.",
  },
  {
    id: 2,
    icon: MapPinned,
    title: "Live Tracking",
    description:
      "Track parcel location in real time with transparent updates from pickup to destination.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Secure Handling",
    description:
      "Each parcel is managed with extra care to keep your items protected throughout the trip.",
  },
  {
    id: 4,
    icon: WalletCards,
    title: "Affordable Pricing",
    description:
      "Premium delivery experience with pricing that stays simple, fair, and customer-friendly.",
  },
  {
    id: 5,
    icon: Clock3,
    title: "Quick Dispatch",
    description:
      "Orders are processed rapidly so your parcel reaches the road without unnecessary delay.",
  },
  {
    id: 6,
    icon: Box,
    title: "Business Parcel Support",
    description:
      "Ideal for online sellers and growing businesses that need reliable recurring delivery.",
  },
];

const ServiceHighlights = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-cyan-50/40" />
      <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute -right-10 bottom-10 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative  px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm"
            >
              Our Services
            </Motion.span>

            <Motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              viewport={{ once: true }}
              className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            >
              Premium Delivery Solutions For Every Need
            </Motion.h2>

            <Motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              viewport={{ once: true }}
              className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
            >
              Discover the services that make parcel sending faster, safer, and
              more convenient for customers and businesses.
            </Motion.p>
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            viewport={{ once: true }}
          >
            <Link
              to="/send-parcel"
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
            >
              Send Parcel
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Motion.div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <Motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="group rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.07)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-sky-100 text-cyan-700 transition duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {service.description}
                </p>

                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-cyan-700">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Motion.div>
            );
          })}
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 rounded-[30px] border border-white/60 bg-slate-900 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.16)] sm:p-8 lg:mt-16 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyan-300">
                Need fast support?
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Book delivery with premium service quality
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                From instant pickup to final drop-off, we make every delivery
                smooth, secure, and reliable.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/coverage"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
              >
                Check Coverage
              </Link>

              <Link
                to="/send-parcel"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default ServiceHighlights;