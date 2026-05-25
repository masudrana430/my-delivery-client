import React, { useState } from "react";
import { motion as Motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircleMore } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    id: 1,
    question: "How long does parcel delivery usually take?",
    answer:
      "Delivery time depends on the destination and service type, but most parcels are dispatched quickly and delivered within the promised timeframe.",
  },
  {
    id: 2,
    question: "Can I track my parcel in real time?",
    answer:
      "Yes. You can follow your parcel status live from pickup to final delivery through our tracking system.",
  },
  {
    id: 3,
    question: "Is my parcel safe during delivery?",
    answer:
      "Absolutely. We use secure handling processes and trusted riders to keep your parcel protected throughout the journey.",
  },
  {
    id: 4,
    question: "Do you provide support if something goes wrong?",
    answer:
      "Yes. Our support team is available to help with delivery questions, parcel updates, and issue resolution.",
  },
  {
    id: 5,
    question: "Can I schedule a pickup from my location?",
    answer:
      "Yes. You can book a pickup directly from your preferred location using our delivery booking flow.",
  },
];

const FaqItem = ({ faq, isOpen, onToggle }) => {
  return (
    <Motion.div
      layout
      className="overflow-hidden rounded-[24px] border border-white/60 bg-white/80 shadow-[0_18px_50px_rgba(15,23,42,0.06)] backdrop-blur-xl"
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
      >
        <h3 className="text-sm font-semibold text-slate-900 sm:text-base lg:text-lg">
          {faq.question}
        </h3>

        <Motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700"
        >
          <ChevronDown className="h-5 w-5" />
        </Motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <Motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-5 pb-5 sm:px-6 sm:pb-6">
              <div className="h-px w-full bg-slate-200" />
              <p className="pt-4 text-sm leading-7 text-slate-600 sm:text-base">
                {faq.answer}
              </p>
            </div>
          </Motion.div>
        )}
      </AnimatePresence>
    </Motion.div>
  );
};

const FaqSection = () => {
  const [openId, setOpenId] = useState(1);

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-cyan-50/40" />
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative  px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <Motion.span
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700 shadow-sm"
            >
              FAQ
            </Motion.span>

            <Motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              viewport={{ once: true }}
              className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
            >
              Frequently Asked Questions
            </Motion.h2>

            <Motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              viewport={{ once: true }}
              className="mt-4 max-w-xl text-sm leading-7 text-slate-600 sm:text-base"
            >
              Get quick answers about our delivery process, parcel tracking,
              support, and premium service experience.
            </Motion.p>

            <Motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22 }}
              viewport={{ once: true }}
              className="mt-8 rounded-[28px] border border-slate-200 bg-slate-900 p-6 text-white shadow-[0_20px_60px_rgba(15,23,42,0.16)]"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-cyan-300">
                <MessageCircleMore className="h-7 w-7" />
              </div>

              <h3 className="text-xl font-bold">Still have questions?</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                Contact our support team for help with bookings, tracking, and
                delivery information.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex items-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5"
              >
                Contact Support
              </Link>
            </Motion.div>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <FaqItem
                  faq={faq}
                  isOpen={openId === faq.id}
                  onToggle={() => handleToggle(faq.id)}
                />
              </Motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;