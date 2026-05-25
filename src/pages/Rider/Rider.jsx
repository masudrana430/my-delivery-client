import React from 'react';
import { useForm, useWatch } from 'react-hook-form';
import useAuth from '../../hooks/useAuth';
import useAxiosSecure from '../../hooks/useAxiosSecure';
import { useLoaderData } from 'react-router';
import Swal from 'sweetalert2';
import Container from '../../Components/Container/Container';

const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors }
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  const riderRegion = useWatch({ control, name: 'region' });

  const handleRiderApplication = (data) => {
    console.log(data);
    axiosSecure.post('/riders', data).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title:
            'Your application has been submitted. We will reach to you in 145 days',
          showConfirmButton: false,
          timer: 2000,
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
            Join Our Team
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Be a Rider
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Apply as a delivery rider and become part of a fast, secure, and
            premium parcel service network.
          </p>
        </div>

        <div className="rounded-[32px] border border-white/70 bg-white/80 p-5 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-8 lg:p-10">
          <form
            onSubmit={handleSubmit(handleRiderApplication)}
            className="text-black"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
              <fieldset className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:p-6">
                <h4 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  Rider Details
                </h4>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Rider Name
                    </label>
                    <input
                      type="text"
                      {...register('name')}
                      defaultValue={user?.displayName}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="Rider Name"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email
                    </label>
                    <input
                      type="text"
                      {...register('email')}
                      defaultValue={user?.email}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="Email Address"
                    />
                  </div>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold text-slate-700">
                      Region
                    </legend>
                    <select
                      {...register('region')}
                      defaultValue="Pick a region"
                      className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    >
                      <option disabled={true}>Pick a region</option>
                      {regions.map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>

                  <fieldset className="space-y-2">
                    <legend className="text-sm font-semibold text-slate-700">
                      District
                    </legend>
                    <select
                      {...register('district')}
                      defaultValue="Pick a district"
                      className="select select-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                    >
                      <option disabled={true}>Pick a district</option>
                      {districtsByRegion(riderRegion).map((r, i) => (
                        <option key={i} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </fieldset>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Your Address
                    </label>
                    <input
                      type="text"
                      {...register('address')}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="Your Address"
                    />
                  </div>
                </div>
              </fieldset>

              <fieldset className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm sm:p-6">
                <h4 className="mb-5 text-xl font-bold text-slate-900 sm:text-2xl">
                  More Details
                </h4>

                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Driving License
                    </label>
                    <input
                      type="text"
                      {...register('license')}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="Driving License"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      NID
                    </label>
                    <input
                      type="text"
                      {...register('nid')}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="NID Number"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Bike
                    </label>
                    <input
                      type="text"
                      {...register('bike')}
                      className="input input-bordered h-12 w-full rounded-xl border-slate-200 bg-white"
                      placeholder="Bike Model / Type"
                    />
                  </div>

                  <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-4">
                    <p className="text-sm font-semibold text-slate-800">
                      Application Note
                    </p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Please provide correct personal and vehicle information for
                      faster application review.
                    </p>
                  </div>
                </div>
              </fieldset>
            </div>

            <div className="mt-8 flex justify-center md:justify-end">
              <input
                type="submit"
                className="btn h-12 rounded-full border-0 bg-slate-900 px-8 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl"
                value="Apply as a Rider"
              />
            </div>
          </form>
        </div>
      </div>
    </section>
    </Container>
  );
};

export default Rider;