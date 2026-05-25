import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import Container from "../../Components/Container/Container";

const Coverage = () => {
  const position = [23.8103, 90.4125];
  const serviceCenters = useLoaderData();

  const mapRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const location = e.target.location.value;
    const district = serviceCenters.find((c) =>
      c.district.toLowerCase().includes(location.toLowerCase())
    );

    if (district) {
      const coord = [district.latitude, district.longitude];
      console.log("Found district:", district, "Coordinate:", coord);
      mapRef.current.flyTo(coord, 14);
    }
  };

  return (
    <Container>
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 px-4 py-10 sm:px-6 lg:px-8">
      <div className="">
        <div className="mb-8 text-center">
          <span className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-700 shadow-sm">
            Service Coverage
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Coverage Map
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Search any district to quickly view its service center location and
            coverage information.
          </p>
        </div>

        <div className="mb-6 grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
          <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[0_20px_70px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
                  Find Your Coverage Area
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Total service centers:{" "}
                  <span className="font-semibold text-slate-800">
                    {serviceCenters.length}
                  </span>
                </p>
              </div>

              <form
                onSubmit={handleSearch}
                className="flex w-full flex-col gap-3 sm:flex-row md:w-auto"
              >
                <label className="flex h-12 w-full items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm sm:min-w-[320px]">
                  <svg
                    className="h-5 w-5 text-slate-400"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="11" cy="11" r="8"></circle>
                      <path d="m21 21-4.3-4.3"></path>
                    </g>
                  </svg>

                  <input
                    type="search"
                    className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
                    name="location"
                    placeholder="Search district..."
                  />
                </label>

                <button
                  type="submit"
                  className="h-12 rounded-2xl bg-slate-900 px-6 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/80 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl">
          <div className="border-b border-slate-200/80 px-5 py-4 sm:px-6">
            <h3 className="text-lg font-bold text-slate-900">Map Overview</h3>
            <p className="mt-1 text-sm text-slate-500">
              Explore all available delivery service centers across the covered
              districts.
            </p>
          </div>

          <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
            <div className="mb-4 rounded-2xl border border-cyan-100 bg-cyan-50/70 px-4 py-3 text-center">
              <p className="text-sm text-slate-600">
                Coverage map visualization appears below. Search for a district
                to focus the map instantly.
              </p>
            </div>

            <div className="overflow-hidden rounded-[28px] border border-slate-200 shadow-sm">
              <MapContainer
                center={position}
                zoom={8}
                scrollWheelZoom={false}
                className="h-[420px] w-full sm:h-[520px] lg:h-[620px]"
                ref={mapRef}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {serviceCenters.map((center, index) => (
                  <Marker
                    position={[center.latitude, center.longitude]}
                    key={index}
                  >
                    <Popup>
                      <div className="space-y-1">
                        <p className="font-semibold">
                          {center.district} Service Center
                        </p>
                        <p>Service Area: {center.covered_area.join(", ")}</p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Coverage;