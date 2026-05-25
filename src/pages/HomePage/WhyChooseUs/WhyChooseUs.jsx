import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  MapPinned,
  Truck,
  Headset,
  ArrowRight,
  PackageCheck,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Safe & Secure Delivery",
    description:
      "Your parcels are handled with extra care through a protected and reliable delivery process.",
  },
  {
    id: 2,
    icon: MapPinned,
    title: "Live Parcel Tracking",
    description:
      "Track every movement in real time and stay updated from pickup to final delivery.",
  },
  {
    id: 3,
    icon: Truck,
    title: "Fast Pickup & Dispatch",
    description:
      "Quick pickup scheduling and efficient dispatch help us deliver faster every day.",
  },
  {
    id: 4,
    icon: Headset,
    title: "24/7 Customer Support",
    description:
      "Our support team is always available to help with parcel status, delivery, and service questions.",
  },
];

const stats = [
  { id: 1, value: "99%", label: "Successful Delivery" },
  { id: 2, value: "24/7", label: "Support Availability" },
  { id: 3, value: "10k+", label: "Parcels Delivered" },
  { id: 4, value: "30 min", label: "Average Dispatch" },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 via-white to-sky-50" />
      <div className="absolute left-0 top-0 h-56 w-56 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="relative  px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center lg:mb-16">
          <Motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm"
          >
            Why Choose Us
          </Motion.span>

          <Motion.h2
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Premium Delivery Experience
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base"
          >
            We combine speed, safety, and smart tracking to deliver a polished
            logistics experience for every customer.
          </Motion.p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="group rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-sky-100 text-cyan-700 transition duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>
              </Motion.div>
            );
          })}
        </div>

        <div className="mt-12 grid gap-4 rounded-[30px] border border-white/60 bg-white/75 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:p-8">
          {stats.map((stat, index) => (
            <Motion.div
              key={stat.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-slate-50 p-5 text-center"
            >
              <div className="mb-3 flex justify-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-50 text-cyan-700">
                  <PackageCheck className="h-5 w-5" />
                </div>
              </div>

              <h4 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {stat.value}
              </h4>
              <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
            </Motion.div>
          ))}
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            to="/send-parcel"
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
          >
            Send a Parcel
            <ArrowRight className="h-4 w-4" />
          </Link>

          <Link
            to="/coverage"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50"
          >
            View Coverage
          </Link>
        </Motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;