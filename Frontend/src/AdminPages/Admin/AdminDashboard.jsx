
import '../Admin/Dashboard.css'
import { useEffect, useState } from 'react'
import { NavLink, Outlet, useNavigate, useOutletContext, useLocation } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext.jsx'
import { useLanguage } from '../../Context/LanguageContext.jsx'
import {
  getStaffAxiosFunction,
  getCustomerFeedbackAxiosFunction
} from '../../Services/AdminApi.js'


// Reusable stat card
function StatCard({ icon, label, children, className }) {
  return (
    <div className={className}>
      <div className="admin-stat-card">
        <div className="admin-stat-icon">
          <i className={`bi ${icon}`}></i>
        </div>
        <div>
          <p>{label}</p>
          <h2>{children}</h2>
        </div>
      </div>
    </div>
  )
}


// ================= LAYOUT (sidebar + page area) =================

function AdminDashboard() {

  const { language } = useLanguage()

  const t = (en, ar) => (language === 'EN' ? en : ar)

  const navigate = useNavigate()
  const location = useLocation()

  // Gets logout function from AuthContext
  const { logout } = useAuth()

  // Shared DATA
  const [staff, setStaff] = useState([])
  const [customers, setCustomers] = useState([])
  const [offers, setOffers] = useState([])

  // Admin logout
  function handleLogout() {
    logout()
    navigate('/admin-login', { replace: true })
  }

  // Fetch staff and customer feedback from database
  useEffect(() => {

    async function loadDashboardData() {

      try {

        const staffResponse = await getStaffAxiosFunction()
        setStaff(staffResponse.data)

        const feedbackResponse = await getCustomerFeedbackAxiosFunction()
        setCustomers(feedbackResponse.data)

      } catch (error) {

        console.error("Failed to load dashboard data:", error)

      }

    }

    loadDashboardData()

  }, [location.pathname])

  // "to" is relative to the dashboard route
  const links = [
    { to: '.',         end: true, icon: 'bi-grid-1x2-fill',     label: t('Dashboard', 'لوحة التحكم') },
    { to: 'staff',     icon: 'bi-people-fill',       label: t('Staff Management', 'إدارة الموظفين') },
    { to: 'customers', icon: 'bi-person-lines-fill', label: t('Customer Feedbacks', 'إدارة الملاحظات') },
    { to: 'offers',    icon: 'bi-tag-fill',          label: t('Offers Management', 'إدارة العروض') },
    { to: 'reports',   icon: 'bi-bar-chart-fill',    label: t('Reports', 'التقارير') },
    { to: 'settings',  icon: 'bi-gear-fill',         label: t('Settings', 'الإعدادات') }
  ]

  return (

    <div className="admin-dashboard">

      <div className="admin-sidebar">

        <div className="admin-brand">
          <i className="bi bi-cup-hot-fill"></i>
          <span>{t('Monarch Bistro', 'مونارك بيسترو')}</span>
        </div>

        <div className="admin-sidebar-title">
          {t('ADMIN PANEL', 'لوحة الإدارة')}
        </div>

        {links.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              isActive ? 'admin-sidebar-link active' : 'admin-sidebar-link'
            }
          >
            <i className={`bi ${link.icon}`}></i>
            <span>{link.label}</span>
          </NavLink>
        ))}

        <button
          className="admin-sidebar-logout"
          onClick={handleLogout}
        >
          <i className="bi bi-box-arrow-left"></i>
          <span>{t('Logout', 'تسجيل الخروج')}</span>
        </button>

      </div>

      <div className="admin-main">
        <Outlet context={{ staff, setStaff, customers, setCustomers, offers, setOffers }} />
      </div>

    </div>

  )

}

export default AdminDashboard


// ================= DASHBOARD HOME (index route) =================

export function AdminHome() {

  const { staff, offers } = useOutletContext()
  const { language } = useLanguage()

  const t = (en, ar) => (language === 'EN' ? en : ar)

  // Show only active offers
  const activeOffers = offers.filter((offer) => offer.status === 'Active')

  return (

    <>

      <div className="admin-welcome">
        <div>
          <span>{t('WELCOME BACK', 'مرحباً بعودتك')}</span>
          <h1>{t('Good to see you, Admin!', 'سعيدون برؤيتك، أيها المسؤول!')}</h1>
          <p>{t('Here is an overview of your café management system.', 'إليك نظرة عامة على نظام إدارة المقهى الخاص بك.')}</p>
        </div>
        <i className="bi bi-cup-hot-fill"></i>
      </div>

      {/* Dashboard Statistics */}
      <div className="row g-4 admin-statistics">

        <StatCard
          className="col-xl-6 col-md-6"
          icon="bi-person-badge-fill"
          label={t('Total Staff', 'إجمالي الموظفين')}
        >
          {staff.length}
        </StatCard>

        <StatCard
          className="col-xl-6 col-md-6"
          icon="bi-cash-stack"
          label={t('Total Revenue', 'إجمالي الإيرادات')}
        >
          0 <small>KWD</small>
        </StatCard>

      </div>

      {/* Current Active Offers */}
      <div className="admin-panel admin-large-panel">

        <div className="admin-panel-title">
          <div>
            <span>{t('OFFERS', 'العروض')}</span>
            <h4>{t('Current Active Offers', 'العروض النشطة الحالية')}</h4>
          </div>
          <i className="bi bi-tag-fill"></i>
        </div>

        <table className="table table-hover align-middle">

          <thead>
            <tr>
              <th>{t('Offer Name', 'اسم العرض')}</th>
            </tr>
          </thead>

          <tbody>

            {activeOffers.length > 0 ? (

              activeOffers.map((offer) => (
                <tr key={offer._id}>
                  <td>{offer.name}</td>
                </tr>
              ))

            ) : (

              <tr>
                <td className="text-center">
                  {t('No active offers available.', 'لا توجد عروض نشطة حالياً.')}
                </td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </>

  )

}


// ================= REPORTS =================

export function AdminReports() {

  const { customers } = useOutletContext()
  const { language } = useLanguage()

  const t = (en, ar) => (language === 'EN' ? en : ar)

  // Calculate total feedback entries from all customers
  const totalFeedbacks = customers.reduce(
    (total, customer) => total + (customer.feedbacks?.length || 0),
    0
  )

  return (

    <div className="admin-panel admin-large-panel">

      <div className="admin-panel-title">
        <div>
          <span>{t('REPORTS', 'التقارير')}</span>
          <h4>{t('Bistro Reports', 'تقارير المطعم')}</h4>
        </div>
        <i className="bi bi-bar-chart-fill"></i>
      </div>

      <div className="row g-4">

        <StatCard
          className="col-md-6"
          icon="bi-bag-check-fill"
          label={t('Total Orders', 'إجمالي الطلبات')}
        >
          0
        </StatCard>

        <StatCard
          className="col-md-6"
          icon="bi-chat-square-heart-fill"
          label={t('Feedback', 'التقييمات')}
        >
          {totalFeedbacks}
        </StatCard>

      </div>

    </div>

  )

}


// ================= SETTINGS =================

export function AdminSettings() {

  const { language } = useLanguage()

  const t = (en, ar) => (language === 'EN' ? en : ar)

  const themes = [
    {
      name: 'Burgundy / Creamy',
      description: 'Elegant burgundy with warm creamy tones.',
      colors: ['#800020', '#F5F0E6'],
      accent: '#C98F9A'
    },
    {
      name: 'Kuwaiti Flag',
      description: 'Inspired by the colors of the Kuwaiti flag.',
      colors: ['#007A3D', '#FFFFFF', '#CE1126', '#000000'],
      accent: '#007A3D'
    },
    {
      name: 'Monochrome Red',
      description: '50% Black, 45% White and 5% Red accents.',
      colors: ['#000000', '#FFFFFF'],
      accent: '#D62828'
    }
  ]

  return (

    <div className="admin-panel admin-large-panel">

      <div className="admin-panel-title">
        <div>
          <span>{t('APPEARANCE', 'المظهر')}</span>
          <h4>{t('Dashboard Themes', 'سمات لوحة التحكم')}</h4>
        </div>
        <i className="bi bi-palette-fill"></i>
      </div>

      <p className="admin-theme-description">
        {t(
          'Choose your preferred dashboard theme. Theme switching will be available in a future update.',
          'اختر المظهر المفضل للوحة التحكم. سيكون تغيير المظهر متاحاً في تحديث مستقبلي.'
        )}
      </p>

      <div className="admin-theme-grid">

        {themes.map((theme) => (

          <div className="admin-theme-card" key={theme.name}>

            <div className="admin-theme-preview">

              {theme.colors.map((color, index) => (
                <div
                  key={index}
                  className="admin-theme-color"
                  style={{ backgroundColor: color }}
                ></div>
              ))}

              <div
                className="admin-theme-accent"
                style={{ backgroundColor: theme.accent }}
              ></div>

            </div>

            <div className="admin-theme-info">
              <h5>{theme.name}</h5>
              <p>{t(theme.description, theme.description)}</p>
              <span className="admin-theme-status">
                {t('Coming Soon', 'قريباً')}
              </span>
            </div>

          </div>

        ))}

      </div>

    </div>

  )

}
