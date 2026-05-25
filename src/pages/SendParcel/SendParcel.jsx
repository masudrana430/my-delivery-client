import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";
import useAxiosSecure from "../../hooks/useAxiosSecure";
import useAuth from "../../hooks/useAuth";
import Container from "../../Components/Container/Container";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];

  const senderRegion = useWatch({
    control,
    name: "senderRegion",
    defaultValue: "",
  });

  const receiverRegion = useWatch({
    control,
    name: "receiverRegion",
    defaultValue: "",
  });

  const districtsByRegion = (region) => {
    const regionsDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionsDistricts.map((d) => d.district);
    return districts;
  };

  const handleSendParcel = (data) => {
    console.log("Form Data:", data);
    const isDocument = data.parcelType === "document";
    const isSameDistrict = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);
    let cost = 0;

    if (isDocument) {
      cost = isSameDistrict ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistrict ? 110 : 150;
      } else {
        const minCharge = isSameDistrict ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistrict
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = minCharge + extraCharge;
      }
    }

    console.log("Calculated Cost:", cost);

    data.cost = cost;

    Swal.fire({
      title: "Are you sure you want to send this parcel?",
      text: "The cost for sending this parcel is " + cost + " taka",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "confirm and continue to payment",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("Server Response:", res.data);
          if (res.data.insertedId) {
            navigate("/dashboard/my-parcels");
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Parcel request sent successfully!",
              showConfirmButton: false,
              timer: 1500,
            });
          }
        });
      }
    });
  };

  return (
    <Container>
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50/40 px-4 py-10 sm:px-6 lg:px-8">
      <div className="">
        <div className="mb-10 text-center">
          <span className="inline-flex rounded-full border border-cyan-200 bg-white px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-700 shadow-sm">
            Parcel Booking
          </span>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Send Parcel
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Fill in the sender and receiver details to book your parcel in a
            smooth, premium delivery experience.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(handleSendParcel)}
          className="mx-auto max-w-6xl rounded-[32px] border border-white/70 bg-white/80 p-5 text-black shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-8 lg:p-10"
        >
          {/* Parcel Type */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 sm:p-6">
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              Parcel Type
            </h3>

            <div className="mt-4 flex flex-wrap gap-4">
              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition hover:border-cyan-300">
                <input
                  type="radio"
                  {...register("parcelType")}
                  value="document"
                  className="radio radio-primary radio-sm"
                  defaultChecked
                />
                <span className="font-medium text-slate-700">Document</span>
              </label>

              <label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 shadow-sm transition hover:border-cyan-300">
                <input
                  type="radio"
                  {...register("parcelType")}
                  value="non-document"
                  className="radio radio-primary radio-sm"
                />
                <span className="font-medium text-slate-700">Non-Document</span>
              </label>
            </div>
          </div>

          {/* Parcel Info */}
          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              Parcel Information
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <fieldset className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Parcel Name
                </label>
                <input
                  type="text"
                  className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  placeholder="Parcel Name"
                  {...register("parcelName", { required: true })}
                />
                {errors.parcelName && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </fieldset>

              <fieldset className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">
                  Parcel Weight
                </label>
                <input
                  type="text"
                  className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  placeholder="Parcel Weight"
                  {...register("parcelWeight", { required: true })}
                />
                {errors.parcelWeight && (
                  <span className="text-sm text-red-500">
                    This field is required
                  </span>
                )}
              </fieldset>
            </div>
          </div>

          {/* Sender + Receiver */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Sender */}
            <fieldset className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm sm:p-6">
              <h4 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                Sender Information
              </h4>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Sender Name"
                    {...register("senderName", { required: true })}
                    defaultValue={user?.displayName}
                  />
                  {errors.senderName && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sender Email
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Sender Email"
                    {...register("senderEmail", { required: true })}
                    defaultValue={user?.email}
                  />
                  {errors.senderEmail && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sender Region
                  </label>
                  <select
                    {...register("senderRegion")}
                    defaultValue=""
                    className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  >
                    <option value="" disabled>
                      Pick a region
                    </option>
                    {regions.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sender District
                  </label>
                  <select
                    {...register("senderDistrict")}
                    defaultValue=""
                    className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  >
                    <option value="" disabled>
                      Pick a district
                    </option>
                    {districtsByRegion(senderRegion).map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Sender Address
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Sender Address"
                    {...register("senderAddress", { required: true })}
                  />
                  {errors.senderAddress && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Receiver */}
            <fieldset className="rounded-3xl border border-slate-200 bg-slate-50/70 p-5 shadow-sm sm:p-6">
              <h4 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                Receiver Information
              </h4>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Receiver Name
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Receiver Name"
                    {...register("receiverName", { required: true })}
                  />
                  {errors.receiverName && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Receiver Email
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Receiver Email"
                    {...register("receiverEmail", { required: true })}
                  />
                  {errors.receiverEmail && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Receiver Region
                  </label>
                  <select
                    {...register("receiverRegion")}
                    defaultValue=""
                    className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  >
                    <option value="" disabled>
                      Pick a region
                    </option>
                    {regions.map((r, i) => (
                      <option key={i} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Receiver District
                  </label>
                  <select
                    {...register("receiverDistrict")}
                    defaultValue=""
                    className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                  >
                    <option value="" disabled>
                      Pick a district
                    </option>
                    {districtsByRegion(receiverRegion).map((d, i) => (
                      <option key={i} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Receiver Address
                  </label>
                  <input
                    type="text"
                    className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    placeholder="Receiver Address"
                    {...register("receiverAddress", { required: true })}
                  />
                  {errors.receiverAddress && (
                    <span className="mt-1 block text-sm text-red-500">
                      This field is required
                    </span>
                  )}
                </div>
              </div>
            </fieldset>
          </div>

          <div className="mt-8 flex justify-center lg:justify-end">
            <input
              type="submit"
              value="Send Parcel"
              className="btn h-12 rounded-full border-0 bg-slate-900 px-8 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
            />
          </div>
        </form>
      </div>
    </section>
    </Container>
  );
};

export default SendParcel;