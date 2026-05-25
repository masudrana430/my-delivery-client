import { createBrowserRouter } from "react-router";
import RootLayouts from "../layouts/RootLayouts";
import Home from "../pages/HomePage/Home/Home";
import Coverage from "../pages/Coverage/Coverage";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Auth/Login/Login";
import Register from "../pages/Auth/Register/Register";
import PrivateRoute from "./PrivateRoute";
import Rider from "../pages/Rider/Rider";
import SendParcel from "../pages/sendParcel/sendParcel";
import DashboardLayout from "../layouts/DashboardLayout";
import MyParcels from "../pages/Dashboard/MyParcels/MyParcels";
import Payment from "../pages/Dashboard/Payment/Payment";
import PaymentSuccess from "../pages/Dashboard/Payment/PaymentSuccess";
import PaymentCancelled from "../pages/Dashboard/Payment/PaymentCancelled";
import PaymentHistory from "../pages/Dashboard/PaymentHistory/PaymentHistory";
import ApproveRiders from "../pages/Dashboard/ApproveRiders/ApproveRiders";
import UsersManagement from "../pages/Dashboard/UsersManagement/UsersManagement";
import AdminRoute from "./AdminRoute";
import AssignRiders from "../pages/Dashboard/AssignRiders/AssignRiders";
import AssignedDeliveries from "../pages/Dashboard/AssignedDeliveries/AssignedDeliveries";
import RiderRoute from "./RiderRoute";
import CompletedDeliveries from "../pages/Dashboard/CompletedDeliveries/CompletedDeliveries";
import ParcelTrack from "../pages/ParcelTrack/ParcelTrack";
import DashboardHome from "../pages/Dashboard/DashboardHome/DashboardHome";
import AboutSection from "../pages/AboutSection/AboutSection";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
        {
            index: true,
            Component: Home
        },
        {
          path: "about",
          element:<AboutSection/> 
        },
        {
          path: "rider",
          element:<PrivateRoute><Rider/></PrivateRoute> ,
          loader: () => fetch('/ServiceCentera.json').then(res => res.json())
        },
        {
          path: "send-parcel",
          element:<PrivateRoute><SendParcel/></PrivateRoute>,
          loader: () => fetch('/ServiceCentera.json').then(res => res.json())
        },
        {
          path: "coverage",
          Component: Coverage,
          loader: () => fetch('/ServiceCentera.json').then(res => res.json())
        },
        {
          path: 'parcel-track/:trackingId',
          Component: ParcelTrack
        }
    ]
  },
  {
    path: '/',
    Component: AuthLayout,
    children:[
      {
        path: 'login',
        Component: Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]

  } ,
  {
    path: 'dashboard',
    element: <PrivateRoute><DashboardLayout/></PrivateRoute>,
    children:[
      {
        index: true,
        Component: DashboardHome
      },
      {
        path: 'my-parcels',
        Component: MyParcels
      } ,
      {
        path: 'payment/:parcelId',
        Component: Payment
      },
      {
        path: 'payment-history',
        Component: PaymentHistory
      } ,
      {
        path: 'payment-success',
        Component: PaymentSuccess
      },
      {
        path: 'payment-cancelled',
        Component: PaymentCancelled
      } ,

      // rider-items
      {
        path: 'assigned-deliveries',
        element: <RiderRoute><AssignedDeliveries/></RiderRoute>
      },
      {
        path: 'completed-deliveries',
        element: <RiderRoute><CompletedDeliveries/></RiderRoute>
      },


      // Admin-only items
      {
        path: 'approve-riders',
        element: <AdminRoute><ApproveRiders/></AdminRoute>
      },
      {
        path: 'assign-riders',
        element: <AdminRoute><AssignRiders/></AdminRoute>
      },
      {
        path: 'users-management',
        element: <AdminRoute><UsersManagement/></AdminRoute>
      },
    ]
  }
]);