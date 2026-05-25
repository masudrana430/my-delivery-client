import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const ReviewCard = ({ review }) => {
  const {userName , review: testimonial , user_photoURL , ratings} = review;
  return (
    <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-sm ring-1 ring-base-200">
      {/* Quote icon */}
      <div className="mb-4 flex items-start">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-base-200/60">
          <FaQuoteLeft className="text-xl text-base-content/40" />
        </div>
      </div>

      {/* Body */}
      <p className="text-sm leading-6 text-base-content/70">{testimonial}</p>

      {/* Divider */}
      <div className="my-5 border-t border-dashed border-base-300" />

      {/* Footer */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="relative h-10 w-10 rounded-full bg-base-200">
          <img
            src={user_photoURL}
            alt={userName}
            className="h-full w-full rounded-full object-cover"
          />
        </div>

        <div className="min-w-0">
          <h4 className="truncate text-sm font-semibold text-base-content">
            {userName}
          </h4>
          <p className="truncate text-xs text-base-content/60">{ratings}</p>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
