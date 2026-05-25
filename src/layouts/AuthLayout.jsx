import React from "react";
import Logo from "../Components/Logo/Logo";
import authImage from "../assets/auth2.png";
import { Outlet } from "react-router";

const AuthLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 px-4 py-8 sm:px-6 lg:px-8">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-sky-200/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col items-center justify-center">
        

        <div className="grid w-full items-center gap-8 rounded-[32px] border border-white/70 bg-white/70 p-4 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-6 lg:grid-cols-2 lg:gap-10 lg:p-8 xl:p-10">
          <div className="order-2 lg:order-1">
            <div className="mx-auto w-full max-w-md rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <Outlet />
            </div>
          </div>

          <div className="order-1 flex items-center justify-center lg:order-2">
            <div className="relative w-full max-w-lg rounded-[28px] bg-gradient-to-br from-slate-50 to-cyan-50 p-4 sm:p-6">
              <img
                src={authImage}
                
                alt="Authentication"
                className="mx-auto h-auto max-h-[420px] w-full object-contain sm:max-h-[500px] lg:max-h-[560px]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;