// Register.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";
import axios from "axios";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const demoAccounts = [
  {
    role: "Admin",
    email: "admin@example.com",
    password: "Admin123@",
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
    badge: "Full Control",
  },
  {
    role: "Rider",
    email: "rider@example.com",
    password: "Rider123@",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    badge: "Delivery Access",
  },
];

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { registerUser, updateUserProfile, signInUser } = useAuth();
  const [quickLoading, setQuickLoading] = useState("");

  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  const handleQuickLogin = (email, password) => {
    setQuickLoading(email);

    signInUser(email, password)
      .then((result) => {
        console.log("Quick login result:", result.user);
        navigate(location?.state || "/", { replace: true });
      })
      .catch((error) => {
        console.error("Quick login error:", error);
      })
      .finally(() => {
        setQuickLoading("");
      });
  };

  const handleRegistration = (data) => {
    const profileImg = data.photo[0];

    registerUser(data.email, data.password)
      .then(() => {
        const formData = new FormData();
        formData.append("image", profileImg);

        const image_API_URL = `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_host_key}`;
        axios
          .post(image_API_URL, formData)
          .then((res) => {
            const photoURL = res.data.data.url;

            const userInfo = {
              email: data.email,
              displayName: data.name,
              photo: photoURL,
            };

            axiosSecure
              .post("/users", userInfo)
              .then((res) => {
                if (res.data.insertedId) {
                  console.log("User info stored in database");
                }
              })
              .catch((error) => {
                console.error("Error storing user info in database:", error);
              });

            const userProfile = {
              displayName: data.name,
              photoURL: photoURL,
            };
            return updateUserProfile(userProfile);
          })
          .then(() => {
            console.log("User profile updated");
            navigate(location?.state || "/");
          })
          .catch((error) => {
            console.error("Profile update error:", error);
          });
      })
      .catch((error) => {
        console.error("Registration error:", error);
      });
  };

  return (
    <div className="w-full max-w-md rounded-[30px] border border-white/70 bg-white/85 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:p-8">
      <div className="mb-6 text-center">
        <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-700">
          Create Account
        </span>

        <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Register
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Join us and start sending parcels with ease
        </p>
      </div>

      <div className="mb-6 rounded-[28px] border border-slate-200/80 bg-[linear-gradient(135deg,rgba(15,23,42,1),rgba(49,46,129,0.96))] p-[1px] shadow-[0_20px_60px_rgba(15,23,42,0.16)]">
        <div className="rounded-[27px] bg-slate-950/95 p-4 text-white">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Quick Access
            </p>
            <h4 className="mt-2 text-lg font-bold tracking-tight text-white">
              Skip registration and continue instantly
            </h4>
            <p className="mt-1 text-sm text-slate-300">
              One-click Admin or Rider entry with a premium shortcut panel.
            </p>
          </div>

          <div className="space-y-3">
            {demoAccounts.map((account) => (
              <button
                key={account.email}
                type="button"
                onClick={() =>
                  handleQuickLogin(account.email, account.password)
                }
                disabled={quickLoading === account.email}
                className="group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:shadow-[0_16px_35px_rgba(6,182,212,0.18)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${account.accent}`}
                />
                <div className="relative flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-base font-bold text-white">
                        {account.role}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200">
                        {account.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">
                      {account.email}
                    </p>
                    <p className="text-xs text-slate-400">
                      {account.password}
                    </p>
                  </div>

                  <div className="rounded-full border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    {quickLoading === account.email ? "Signing In..." : "Enter"}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(handleRegistration)} className="space-y-5">
        <fieldset className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Name
            </label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="input input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white px-4 text-slate-800 shadow-sm focus:border-cyan-400 focus:outline-none"
              placeholder="Enter your full name"
            />
            {errors.name?.type === "required" && (
              <span className="mt-2 block text-sm text-red-500">
                Name is required
              </span>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Photo
            </label>
            <input
              type="file"
              {...register("photo", { required: false })}
              className="file-input file-input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white text-slate-700"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="input input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white px-4 text-slate-800 shadow-sm focus:border-cyan-400 focus:outline-none"
              placeholder="Enter your email"
            />
            {errors.email?.type === "required" && (
              <span className="mt-2 block text-sm text-red-500">
                Email is required
              </span>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Password
            </label>
            <input
              type="password"
              {...register("password", {
                required: true,
                minLength: 5,
                pattern: /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/,
              })}
              className="input input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white px-4 text-slate-800 shadow-sm focus:border-cyan-400 focus:outline-none"
              placeholder="Enter your password"
            />
            {errors.password?.type === "required" && (
              <span className="mt-2 block text-sm text-red-500">
                Password is required
              </span>
            )}
            {errors.password?.type === "minLength" && (
              <span className="mt-2 block text-sm text-red-500">
                Password must be at least 5 characters
              </span>
            )}
            {errors.password?.type === "pattern" && (
              <span className="mt-2 block text-sm text-red-500">
                Password must contain uppercase, lowercase, number, and special
                character
              </span>
            )}
          </div>

          <div className="flex items-center justify-end">
            <a className="text-sm font-medium text-cyan-700 transition hover:text-cyan-600">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            className="btn mt-2 h-12 w-full rounded-2xl border-0 bg-slate-900 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
          >
            Register
          </button>
        </fieldset>

        <div className="relative py-1">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center">
            <span className="bg-white px-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-400">
              Or continue with
            </span>
          </div>
        </div>

        <SocialLogin />

        <p className="pt-2 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link
            state={location.state}
            className="font-semibold text-cyan-700 transition hover:text-cyan-600"
            to="/login"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;