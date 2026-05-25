// Login.jsx
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../hooks/useAuth";
import { Link, useLocation, useNavigate } from "react-router";
import SocialLogin from "../SocialLogin/SocialLogin";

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

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const { signInUser } = useAuth();
  const [quickLoading, setQuickLoading] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  const getRedirectPath = () =>
    location?.state?.pathname || location?.state || "/";

  const handleLogin = (data) => {
    console.log("Login data:", data);

    signInUser(data.email, data.password)
      .then((result) => {
        const redirectPath = getRedirectPath();
        console.log("Login result:", result.user);
        navigate(redirectPath, { replace: true });
      })
      .catch((error) => {
        console.error("Login error:", error);
      });
  };

  const handleQuickLogin = (email, password) => {
    setQuickLoading(email);

    signInUser(email, password)
      .then((result) => {
        const redirectPath = getRedirectPath();
        console.log("Quick login result:", result.user);
        navigate(redirectPath, { replace: true });
      })
      .catch((error) => {
        console.error("Quick login error:", error);
      })
      .finally(() => {
        setQuickLoading("");
      });
  };

  return (
    <div className="w-full max-w-md rounded-[30px] border border-white/70 bg-white/85 p-6 shadow-[0_20px_80px_rgba(15,23,42,0.10)] backdrop-blur-xl sm:p-8">
      <div className="mb-6 text-center">
        <span className="inline-flex rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-700">
          Welcome Back
        </span>

        <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900">
          Sign In
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Sign in to continue to your account
        </p>
      </div>

      <div className="mb-6 rounded-[28px] border border-slate-200/80 bg-[linear-gradient(135deg,rgba(15,23,42,1),rgba(8,47,73,0.96))] p-[1px] shadow-[0_20px_60px_rgba(15,23,42,0.16)]">
        <div className="rounded-[27px] bg-slate-950/95 p-4 text-white">
          <div className="mb-4">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
              Quick Access
            </p>
            <h4 className="mt-2 text-lg font-bold tracking-tight text-white">
              Login instantly as Admin or Rider
            </h4>
            <p className="mt-1 text-sm text-slate-300">
              Premium demo access with one click.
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
                className={`group relative w-full overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 p-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:shadow-[0_16px_35px_rgba(6,182,212,0.18)] disabled:cursor-not-allowed disabled:opacity-70`}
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

      <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">
        <fieldset className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Email
            </label>
            <input
              type="email"
              className="input input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white px-4 text-slate-800 shadow-sm focus:border-cyan-400 focus:outline-none"
              placeholder="Enter your email"
              {...register("email", { required: true })}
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
              className="input input-bordered h-12 w-full rounded-2xl border-slate-200 bg-white px-4 text-slate-800 shadow-sm focus:border-cyan-400 focus:outline-none"
              placeholder="Enter your password"
              {...register("password", { required: true, minLength: 5 })}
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
          </div>

          <div className="flex items-center justify-end">
            <a className="text-sm font-medium text-cyan-700 transition hover:text-cyan-600">
              Forgot password?
            </a>
          </div>

          <button className="btn mt-2 h-12 w-full rounded-2xl border-0 bg-slate-900 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl">
            Login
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
          Don&apos;t have an account?{" "}
          <Link
            state={location.state}
            className="font-semibold text-cyan-700 transition hover:text-cyan-600"
            to="/register"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;