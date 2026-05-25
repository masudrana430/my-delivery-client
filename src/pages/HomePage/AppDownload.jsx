import React from "react";
import { motion as Motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Smartphone,
  MapPinned,
  BellRing,
  ShieldCheck,
  ScanSearch,
  Star,
} from "lucide-react";

const features = [
  {
    id: 1,
    icon: MapPinned,
    title: "Live Tracking",
    description: "Track every parcel in real time with smooth location updates.",
  },
  {
    id: 2,
    icon: BellRing,
    title: "Instant Alerts",
    description: "Receive delivery status notifications from pickup to drop-off.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Safe Experience",
    description: "Enjoy secure parcel management with trusted service quality.",
  },
  {
    id: 4,
    icon: ScanSearch,
    title: "Easy Monitoring",
    description: "Check parcel details and progress from one clean dashboard.",
  },
];

const AppDownload = () => {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950" />
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

      <div className="relative  px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <Motion.span
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="inline-flex rounded-full border border-cyan-400/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300 backdrop-blur-md"
            >
              Mobile App
            </Motion.span>

            <Motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              viewport={{ once: true }}
              className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              Manage Delivery From Your Phone
            </Motion.h2>

            <Motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              viewport={{ once: true }}
              className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base"
            >
              Book parcels, follow delivery progress, get instant alerts, and
              enjoy a premium logistics experience directly from your mobile
              device.
            </Motion.p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <Motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    viewport={{ once: true }}
                    className="rounded-[24px] border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      {feature.description}
                    </p>
                  </Motion.div>
                );
              })}
            </div>

            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
              >
                Download App
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/send-parcel"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15"
              >
                Send Parcel
              </Link>
            </Motion.div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <Motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true }}
              className="relative w-full max-w-md"
            >
              <div className="mx-auto rounded-[36px] border border-white/10 bg-white/10 p-4 shadow-[0_24px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl">
                <div className="rounded-[30px] bg-gradient-to-br from-slate-900 via-slate-800 to-cyan-900 p-5">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                        myDelivery App
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-white">
                        Smart Delivery Panel
                      </h3>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                      <Smartphone className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/10 p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <div>
                        <p className="text-xs text-slate-300">Current Shipment</p>
                        <h4 className="text-lg font-bold text-white">
                          Parcel In Transit
                        </h4>
                      </div>

                      <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                        Live
                      </div>
                    </div>

                    <div className="space-y-4">
                      {[
                        { label: "Order Confirmed", progress: "100%" },
                        { label: "Courier Picked Up", progress: "85%" },
                        { label: "Arriving Soon", progress: "55%" },
                      ].map((item) => (
                        <div key={item.label}>
                          <div className="mb-2 flex items-center justify-between text-sm">
                            <span className="text-white">{item.label}</span>
                            <span className="text-slate-300">{item.progress}</span>
                          </div>
                          <div className="h-2 rounded-full bg-white/10">
                            <div
                              className="h-2 rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-orange-200"
                              style={{ width: item.progress }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-xs text-slate-300">Rating</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Star className="h-4 w-4 fill-cyan-300 text-cyan-300" />
                        <span className="text-lg font-bold text-white">4.9</span>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/10 p-4">
                      <p className="text-xs text-slate-300">Active Support</p>
                      <p className="mt-2 text-lg font-bold text-white">24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              <Motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-10 hidden rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl md:block"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-300">
                  Delivery Alert
                </p>
                <h4 className="mt-1 text-sm font-bold text-white">
                  Rider is on the way
                </h4>
              </Motion.div>

              <Motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-6 bottom-10 hidden rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl md:block"
              >
                <p className="text-xs uppercase tracking-[0.16em] text-cyan-300">
                  Parcel Status
                </p>
                <h4 className="mt-1 text-sm font-bold text-white">
                  Secure & tracked
                </h4>
              </Motion.div>
            </Motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;