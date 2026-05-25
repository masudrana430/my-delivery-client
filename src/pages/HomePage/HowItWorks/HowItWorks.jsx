import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  MapPinned,
  Package,
  Truck,
  CircleCheckBig,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    id: 1,
    icon: MapPinned,
    title: "Choose Pickup Location",
    description:
      "Enter your pickup and delivery details with a smooth and simple booking flow.",
  },
  {
    id: 2,
    icon: Package,
    title: "Pack & Confirm Order",
    description:
      "Secure your parcel, confirm the request, and let our system prepare instant dispatch.",
  },
  {
    id: 3,
    icon: Truck,
    title: "Courier Pickup & Delivery",
    description:
      "Our rider collects the parcel quickly and moves it safely toward the destination.",
  },
  {
    id: 4,
    icon: CircleCheckBig,
    title: "Track & Complete",
    description:
      "Get live updates, delivery confirmation, and a premium customer experience end to end.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-cyan-50/50" />
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative  px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-3xl text-center lg:mb-16">
          <Motion.span
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm"
          >
            How It Works
          </Motion.span>

          <Motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            viewport={{ once: true }}
            className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            Easy Delivery In 4 Simple Steps
          </Motion.h2>

          <Motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            viewport={{ once: true }}
            className="mt-4 text-sm leading-7 text-slate-600 sm:text-base"
          >
            From booking to doorstep arrival, our delivery process is designed
            to feel fast, transparent, and premium on every device.
          </Motion.p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-100 to-sky-100 text-cyan-700 transition duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </div>

                  <span className="text-4xl font-extrabold text-slate-100">
                    0{step.id}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                <div className="mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 transition-all duration-300 group-hover:w-24" />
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
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Ready to send?
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl lg:text-4xl">
                Book your parcel delivery with confidence
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-300 sm:text-base">
                Fast pickup, secure parcel handling, and reliable delivery
                tracking — all in one premium experience.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/send-parcel"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Send Parcel
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/coverage"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
              >
                Check Coverage
              </Link>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;