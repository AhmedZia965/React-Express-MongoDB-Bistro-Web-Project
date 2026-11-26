
import { createBrowserRouter, useOutletContext, Navigate } from 'react-router-dom'

import App from './App.jsx'
import ProtectedRoute from './RoutesProtection/ProtectedRoute.jsx'
import Hero from './components/Hero'
import Menu from './components/Menu'
import MainMenu from './components/MainMenu'
import About from './components/About'
import Offers from './components/Offers'
import Footer from './components/Footer'
import Rewards from './components/Rewards'
import LearnMore from './components/LearnMore'
import Location from './components/Location'

import CustomerSignup from './AdminPages/Customer/CustomerSignUp'
import CustomerLogin from './AdminPages/Customer/CustomerLogin'
import CustomerFeedback from './AdminPages/Customer/CustomerFeedback'
import CustomerProfile from './AdminPages/Customer/CustomerProfile'
import ProfileManagement from './AdminPages/Customer/ProfileManagement'
import Addresses from './AdminPages/Customer/Addresses'
import Cart from './AdminPages/Customer/Cart'
import Checkout from './AdminPages/Customer/Checkout'

import StaffLogin from './AdminPages/Staff/StaffLogin'
import StaffDashboard from './AdminPages/Staff/StaffDashboard'
import StaffMenu from './AdminPages/Staff/StaffMenu'
import StaffOrders from './AdminPages/Staff/StaffOrders'
import StaffProfile from './AdminPages/Staff/StaffProfile'

import AdminLogin from './AdminPages/Admin/AdminLogin'
import AdminDashboard, {
    AdminHome,
    AdminReports,
    AdminSettings
} from './AdminPages/Admin/AdminDashboard'
import StaffManagement from './AdminPages/Admin/StaffManagement'
import CustomerManagement from './AdminPages/Admin/CustomerManagement'
import AdminOfferManagement from './AdminPages/Admin/AdminOfferManagement'


// Gets language and setLanguage from App
function RouteWrapper({ children }) {
    const { language, setLanguage } = useOutletContext()

    return children({ language, setLanguage })
}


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
        // App controls the common layout
        path: '/',
        element: <App />,

        children: [

            // ================= CUSTOMER PAGES =================

            // Main landing page
            {
                index: true,
                element: (
                    <RouteWrapper>
                        {({ language, setLanguage }) => (
                            <>
                                <Hero language={language} />
                                <Menu language={language} />
                                <About language={language} />
                                <Offers language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Rewards page
            {
                path: 'rewards',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <Rewards language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Addresses Form page
            {
                path: 'addresses',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <RouteWrapper>
                            {({ language }) => (
                                <>
                                    <Addresses language={language} />
                                    <Footer language={language} />
                                </>
                            )}
                        </RouteWrapper>
                    </ProtectedRoute>
                )
            },

            // Main Menu page
            {
                path: 'menu',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <MainMenu language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Cart page
            {
                path: 'cart',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <Cart language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Checkout page
            {
                path: 'checkout',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <RouteWrapper>
                            {({ language }) => (
                                <>
                                    <Checkout language={language} />
                                    <Footer language={language} />
                                </>
                            )}
                        </RouteWrapper>
                    </ProtectedRoute>
                )
            },

            // Location page
            {
                path: 'location',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <Location language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Learn More page
            {
                path: 'learn-more',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <LearnMore language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Customer Signup page
            {
                path: 'signup',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <CustomerSignup language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Customer Login page
            {
                path: 'login',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <CustomerLogin language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Customer Feedback page
            {
                path: 'feedback',
                element: (
                    <RouteWrapper>
                        {({ language }) => (
                            <>
                                <CustomerFeedback language={language} />
                                <Footer language={language} />
                            </>
                        )}
                    </RouteWrapper>
                )
            },

            // Customer Profile page
            {
                path: 'profile',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <RouteWrapper>
                            {({ language }) => (
                                <>
                                    <CustomerProfile language={language} />
                                    <Footer language={language} />
                                </>
                            )}
                        </RouteWrapper>
                    </ProtectedRoute>
                )
            },

            // Profile Management page
            {
                path: 'profile-management',
                element: (
                    <ProtectedRoute tokenKey="customerToken" redirectTo="/login">
                        <RouteWrapper>
                            {({ language }) => (
                                <>
                                    <ProfileManagement language={language} />
                                    <Footer language={language} />
                                </>
                            )}
                        </RouteWrapper>
                    </ProtectedRoute>
                )
            },

            // ================= STAFF PAGES =================

            // Staff Login
            {
                path: 'staff-login',
                element: (
                    <RouteWrapper>
                        {({ language, setLanguage }) => (
                            <StaffLogin
                                language={language}
                                setLanguage={setLanguage}
                            />
                        )}
                    </RouteWrapper>
                )
            },

            // Staff Dashboard - All Staff
            {
                path: 'staff-dashboard',
                element: (
                    <StaffRoute>
                        <RouteWrapper>
                            {({ language, setLanguage }) => (
                                <StaffDashboard
                                    language={language}
                                    setLanguage={setLanguage}
                                />
                            )}
                        </RouteWrapper>
                    </StaffRoute>
                )
            },

            // Staff Menu Management - Manager Only
            {
                path: 'staff-menu',
                element: (
                    <StaffRoute allowedRoles={['Manager']}>
                        <RouteWrapper>
                            {({ language, setLanguage }) => (
                                <StaffMenu
                                    language={language}
                                    setLanguage={setLanguage}
                                />
                            )}
                        </RouteWrapper>
                    </StaffRoute>
                )
            },

            // Staff Orders - Manager and Chef
            {
                path: 'staff-orders',
                element: (
                    <StaffRoute allowedRoles={['Manager', 'Chef']}>
                        <RouteWrapper>
                            {({ language, setLanguage }) => (
                                <StaffOrders
                                    language={language}
                                    setLanguage={setLanguage}
                                />
                            )}
                        </RouteWrapper>
                    </StaffRoute>
                )
            },

            // Staff Profile - All Staff
            {
                path: 'staff-profile',
                element: (
                    <StaffRoute>
                        <RouteWrapper>
                            {({ language, setLanguage }) => (
                                <StaffProfile
                                    language={language}
                                    setLanguage={setLanguage}
                                />
                            )}
                        </RouteWrapper>
                    </StaffRoute>
                )
            },


            // ================= ADMIN PAGES =================

            // Admin Login
            {
                path: 'admin-login',
                element: (
                    <RouteWrapper>
                        {({ language, setLanguage }) => (
                            <AdminLogin
                                language={language}
                                setLanguage={setLanguage}
                            />
                        )}
                    </RouteWrapper>
                )
            },

            // Admin Dashboard (sidebar layout) with its child pages
            {
                path: 'admin-dashboard',
                element: (
                    <ProtectedRoute
                        tokenKey="adminToken"
                        redirectTo="/admin-login"
                    >
                        <RouteWrapper>
                            {({ language, setLanguage }) => (
                                <AdminDashboard
                                    language={language}
                                    setLanguage={setLanguage}
                                />
                            )}
                        </RouteWrapper>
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
