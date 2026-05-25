import React from "react";
import { Link } from "react-router-dom";
import Logo from "../../../Components/Logo/Logo";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-slate-200 bg-gradient-to-b from-white to-slate-50 text-slate-700">
      <div className=" px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 w-fit">
              <Logo />
            </div>

            <p className="max-w-sm text-sm leading-7 text-slate-500">
              myDelivery provides fast, secure, and reliable parcel delivery
              with premium support and live tracking for every shipment.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-red-300 hover:text-red-500"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
                </svg>
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="fill-current"
                >
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.378 14.192 5 15.115 5H18V0h-3.808C10.596 0 9 1.583 9 4.615V8z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="transition hover:text-cyan-600">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-cyan-600">
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/send-parcel"
                  className="transition hover:text-cyan-600"
                >
                  Send Parcel
                </Link>
              </li>
              <li>
                <Link to="/coverage" className="transition hover:text-cyan-600">
                  Coverage
                </Link>
              </li>
              <li>
                <Link to="/rider" className="transition hover:text-cyan-600">
                  Be a Rider
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>Same Day Delivery</li>
              <li>Express Parcel</li>
              <li>Live Tracking</li>
              <li>Secure Handling</li>
              <li>Business Delivery</li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-slate-900">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>support@mydelivery.com</li>
              <li>+880 1234-567890</li>
              <li>Dhaka, Bangladesh</li>
              <li>24/7 Customer Support</li>
            </ul>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">
                Need help with a parcel?
              </p>
              <p className="mt-2 text-sm text-slate-500">
                Track your order or contact our support team anytime.
              </p>
              <Link
                to="/coverage"
                className="mt-4 inline-flex rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Get Support
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-center text-sm text-slate-500 md:flex-row md:text-left">
          <p>© {currentYear} myDelivery. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/" className="transition hover:text-cyan-600">
              Privacy Policy
            </Link>
            <Link to="/" className="transition hover:text-cyan-600">
              Terms of Service
            </Link>
            <Link to="/" className="transition hover:text-cyan-600">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;