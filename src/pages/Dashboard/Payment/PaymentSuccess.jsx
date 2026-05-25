import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get("session_id");
  const axiosSecure = useAxiosSecure();
//   console.log("Session ID:", sessi onId);

  useEffect(() => {
    if (sessionId) {
      axiosSecure
        .patch(`/payment-success?session_id=${sessionId}`)
        .then((res) => {
          console.log("Payment success response:", res.data);
            setPaymentInfo({
                transactionId: res.data.transactionId,
                trackingId: res.data.trackingId,
            })
        })        .catch((err) => {
          console.error("Error updating payment status:", err);
        });
    }
  }, [sessionId, axiosSecure]);
  return (
    <div>
      <h2>Payment Successful!</h2>
      <p>Transaction ID: {paymentInfo?.transactionId}</p>
      <p>Tracking ID: {paymentInfo?.trackingId}</p>
    </div>
  );
};

export default PaymentSuccess;
