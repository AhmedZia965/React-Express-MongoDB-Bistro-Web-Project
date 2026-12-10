
import { createBrowserRouter, Navigate } from 'react-router-dom'

import App from './app.jsx'
import ProtectedRoute from './RoutesProtection/ProtectedRoute.jsx'
import Hero from './Components/Hero.jsx'
import Menu from './Components/Menu.jsx'
import MainMenu from './Components/MainMenu.jsx'
import About from './Components/About.jsx'
import Offers from './Components/Offers.jsx'
import Footer from './Components/Footer.jsx'
import Rewards from './Components/Rewards.jsx'
import LearnMore from './Components/LearnMore.jsx'
import Location from './Components/Location.jsx'

import CustomerSignup from './AdminPages/Customer/CustomerSignUp.jsx'
import CustomerLogin from './AdminPages/Customer/CustomerLogin.jsx'
import CustomerFeedback from './AdminPages/Customer/CustomerFeedback.jsx'
import CustomerProfile from './AdminPages/Customer/CustomerProfile.jsx'
import ProfileManagement from './AdminPages/Customer/ProfileManagement.jsx'
import Addresses from './AdminPages/Customer/Addresses.jsx'
import Cart from './AdminPages/Customer/Cart.jsx'
import Checkout from './AdminPages/Customer/Checkout.jsx'

import StaffLogin from './AdminPages/Staff/StaffLogin.jsx'
import StaffDashboard from './AdminPages/Staff/StaffDashboard.jsx'
import StaffMenu from './AdminPages/Staff/StaffMenu.jsx'
import StaffOrders from './AdminPages/Staff/StaffOrders.jsx'
import StaffProfile from './AdminPages/Staff/StaffProfile.jsx'

import AdminLogin from './AdminPages/Admin/AdminLogin.jsx'
import AdminDashboard, {
    AdminHome,
    AdminReports,
    AdminSettings
} from './AdminPages/Admin/AdminDashboard.jsx'
import StaffManagement from './AdminPages/Admin/StaffManagement.jsx'
import CustomerManagement from './AdminPages/Admin/CustomerManagement.jsx'
import AdminOfferManagement from './AdminPages/Admin/AdminOfferManagement.jsx'


// Protects Staff Routes
function StaffRoute({ children, allowedRoles }) {

    const staffToken = sessionStorage.getItem('staffToken')
    const staffRole = sessionStorage.getItem('staffRole')

    if (!staffToken) {
        return <Navigate to="/staff-login" replace />
    }

    if (allowedRoles && !allowedRoles.includes(staffRole)) {
        return <Navigate to="/staff-dashboard" replace />
    }

    return children
}


// Creates the browser router
const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,

        children: [

            // ================= CUSTOMER PAGES =================

            // Main landing page
            {
                index: true,
                element: (
                    <>
                        <Hero />
                        <Menu />
                        <About />
                        <Offers />
                        <Footer />
                    </>
                )
            },

            // Rewards page
            {
                path: 'rewards',
                element: (
                    <>
                        <Rewards />
                        <Footer />
                    </>
                )
            },

            // Addresses Form page
            {
                path: 'addresses',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <>
                            <Addresses />
                            <Footer />
                        </>
                    </ProtectedRoute>
                )
            },

            // Main Menu page
            {
                path: 'menu',
                element: (
                    <>
                        <MainMenu />
                        <Footer />
                    </>
                )
            },

            // Cart page
            {
                path: 'cart',
                element: (
                    <>
                        <Cart />
                        <Footer />
                    </>
                )
            },

            // Checkout page
            {
                path: 'checkout',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <>
                            <Checkout />
                            <Footer />
                        </>
                    </ProtectedRoute>
                )
            },

            // Location page
            {
                path: 'location',
                element: (
                    <>
                        <Location />
                        <Footer />
                    </>
                )
            },

            // Learn More page
            {
                path: 'learn-more',
                element: (
                    <>
                        <LearnMore />
                        <Footer />
                    </>
                )
            },

            // Customer Signup page
            {
                path: 'signup',
                element: (
                    <>
                        <CustomerSignup />
                        <Footer />
                    </>
                )
            },

            // Customer Login page
            {
                path: 'login',
                element: (
                    <>
                        <CustomerLogin />
                        <Footer />
                    </>
                )
            },

            // Customer Feedback page
            {
                path: 'feedback',
                element: (
                    <>
                        <CustomerFeedback />
                        <Footer />
                    </>
                )
            },

            // Customer Profile page
            {
                path: 'profile',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <>
                            <CustomerProfile />
                            <Footer />
                        </>
                    </ProtectedRoute>
                )
            },

            // Profile Management page
            {
                path: 'profile-management',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <>
                            <ProfileManagement />
                            <Footer />
                        </>
                    </ProtectedRoute>
                )
            },


            // ================= STAFF PAGES =================

            // Staff Login
            {
                path: 'staff-login',
                element: <StaffLogin />
            },

            // Staff Dashboard - All Staff
            {
                path: 'staff-dashboard',
                element: (
                    <StaffRoute>
                        <StaffDashboard />
                    </StaffRoute>
                )
            },

            // Staff Menu Management - Manager Only
            {
                path: 'staff-menu',
                element: (
                    <StaffRoute allowedRoles={['Manager']}>
                        <StaffMenu />
                    </StaffRoute>
                )
            },

            // Staff Orders - Manager and Chef
            {
                path: 'staff-orders',
                element: (
                    <StaffRoute allowedRoles={['Manager', 'Chef']}>
                        <StaffOrders />
                    </StaffRoute>
                )
            },

            // Staff Profile - All Staff
            {
                path: 'staff-profile',
                element: (
                    <StaffRoute>
                        <StaffProfile />
                    </StaffRoute>
                )
            },


            // ================= ADMIN PAGES =================

            // Admin Login
            {
                path: 'admin-login',
                element: <AdminLogin />
            },

            // Admin Dashboard with nested pages
            {
                path: 'admin-dashboard',
                element: (
                    <ProtectedRoute
                        tokenKey="adminToken"
                        redirectTo="/admin-login"
                    >
                        <AdminDashboard />
                    </ProtectedRoute>
                ),

                children: [

                    // /admin-dashboard
                    { index: true, element: <AdminHome /> },

                    // /admin-dashboard/staff
                    { path: 'staff', element: <StaffManagement /> },

                    // /admin-dashboard/customers
                    { path: 'customers', element: <CustomerManagement /> },

                    // /admin-dashboard/offers
                    { path: 'offers', element: <AdminOfferManagement /> },

                    // /admin-dashboard/reports
                    { path: 'reports', element: <AdminReports /> },

                    // /admin-dashboard/settings
                    { path: 'settings', element: <AdminSettings /> }

                ]
            }

        ]
    }
])

export default router
