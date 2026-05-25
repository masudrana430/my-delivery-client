import React from "react";
import Logo from "../../Components/Logo/Logo";
import { Link, NavLink } from "react-router-dom";
import useAuth from "../../hooks/useAuth";

const NavBar = () => {
  const { user, logOut } = useAuth();

  const handleLogout = () => {
    logOut()
      .then(() => {
        console.log("User logged out");
      })
      .catch((error) => {
        console.error("Logout error:", error);
      });
  };

  const navLinkClass = ({ isActive }) =>
    `relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-slate-900 text-white shadow-md"
        : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
    }`;

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Send Parcel", path: "/send-parcel" },
    { name: "Be a Rider", path: "/rider" },
    { name: "Coverage", path: "/coverage" },
  ];

  const dashboardItems = user
    ? [
        { name: "My Parcels", path: "/dashboard/my-parcels" },
        { name: "Dashboard", path: "/dashboard" },
      ]
    : [];

  const allNavItems = [...navItems, ...dashboardItems];

  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-white/75 backdrop-blur-xl">
      <div className=" px-4 sm:px-6 lg:px-8">
        <div className="navbar min-h-[84px] px-0">
          <div className="navbar-start gap-2">
            <div className="dropdown lg:hidden">
              <button
                tabIndex={0}
                className="btn btn-ghost btn-circle border border-slate-200 bg-white/80 shadow-sm hover:bg-slate-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-slate-700"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content z-[100] mt-4 w-72 rounded-3xl border border-white/40 bg-white/95 p-3 shadow-2xl backdrop-blur-xl"
              >
                {allNavItems.map((item) => (
                  <li key={item.path} className="mb-1">
                    <NavLink to={item.path} className={navLinkClass}>
                      {item.name}
                    </NavLink>
                  </li>
                ))}

                <div className="mt-3 border-t border-slate-200 pt-3">
                  {user ? (
                    <button
                      onClick={handleLogout}
                      className="btn w-full rounded-full border-0 bg-slate-900 text-white shadow-md hover:bg-slate-800"
                    >
                      Logout
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      className="btn w-full rounded-full border-0 bg-slate-900 text-white shadow-md hover:bg-slate-800"
                    >
                      Login
                    </Link>
                  )}
                </div>
              </ul>
            </div>

            <Logo />
          </div>

          <div className="navbar-center hidden lg:flex">
            <div className="rounded-full border border-slate-200 bg-white/80 p-1.5 shadow-sm backdrop-blur-md">
              <ul className="flex items-center gap-1">
                {allNavItems.map((item) => (
                  <li key={item.path}>
                    <NavLink to={item.path} className={navLinkClass}>
                      {item.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="navbar-end gap-2 sm:gap-3">
            

            {user ? (
              <button
                onClick={handleLogout}
                className="btn hidden sm:inline-flex rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="btn hidden sm:inline-flex rounded-full border border-slate-200 bg-white text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-50 hover:shadow-md"
              >
                Login
              </Link>
            )}

            <Link
              to="/rider"
              className="btn rounded-full border-0 bg-slate-900 px-4 text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl sm:px-6"
            >
              Be a Rider
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;