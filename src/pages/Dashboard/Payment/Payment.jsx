import React from "react";
import { useParams } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const Payment = () => {
  const { parcelId } = useParams();
  const axiosSecure = useAxiosSecure();

  const { isLoading, data: parcel } = useQuery({
    queryKey: ["parcels", parcelId],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels/${parcelId}`);
      return res.data;
    },
  });

  const handlePayment = async () =>{
    const paymentInfo = {
        cost: parcel.cost,
        parcelId: parcel._id,
        senderEmail: parcel.senderEmail,
        parcelName: parcel.parcelName
    }

    const res = await axiosSecure.post('/create-checkout-session', paymentInfo);
    console.log('Payment Intent Response:', res.data);
    window.location.href = res.data.url; // Redirect to Stripe Checkout

  }

  if (isLoading) {
    return <div>
        <span className="loading loading-infinity loading-xl"></span>
      </div>
    
  }

  return (
  <div>
    <h2>please pay $ {parcel.cost} : {parcel.parcelName}</h2>
    <button  className="btn btn-primary text-black" onClick={handlePayment}> Pay Now</button>
  </div>
  );
};
export default Payment;
