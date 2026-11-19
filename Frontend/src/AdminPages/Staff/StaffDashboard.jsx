
import { Link, useNavigate } from 'react-router-dom'

import StaffNavbar from './StaffNavbar'
import StaffFooter from './StaffFooter'

function StaffDashboard({ language, setLanguage }) {

  const navigate = useNavigate()

  const staffRole = sessionStorage.getItem('staffRole')

  // Handles staff logout
  function handleLogout() {
    sessionStorage.removeItem('staffLoggedIn')
    sessionStorage.removeItem('staffId')
    sessionStorage.removeItem('staffEmail')
    sessionStorage.removeItem('staffToken')
    sessionStorage.removeItem('staffName')
    sessionStorage.removeItem('employeeId')
    sessionStorage.removeItem('staffRole')
    sessionStorage.removeItem('staffWorkTime')

    navigate('/staff-login')
  }

  // ================= DASHBOARD CARDS =================

  const dashboardCards = [

    {
      icon: 'bi-menu-button-wide',

      title: language === 'EN'
        ? 'Menu Management'
        : 'إدارة القائمة',

      description: language === 'EN'
        ? 'Add, edit and manage menu items.'
        : 'إضافة وتعديل وإدارة عناصر القائمة.',

      button: language === 'EN'
        ? 'Manage Menu'
        : 'إدارة القائمة',

      path: '/staff-menu',

      allowedRoles: ['Manager']
    },


    {
      icon: 'bi-receipt',

      title: language === 'EN'
        ? 'Orders'
        : 'الطلبات',

      description: language === 'EN'
        ? 'View and manage customer orders.'
        : 'عرض وإدارة طلبات العملاء.',

      button: language === 'EN'
        ? 'View Orders'
        : 'عرض الطلبات',

      path: '/staff-orders',

      allowedRoles: ['Manager', 'Chef']
    },


    {
      icon: 'bi-person-badge',

      title: language === 'EN'
        ? 'Staff Profile'
        : 'الملف الشخصي للموظف',

      description: language === 'EN'
        ? 'View your personal details.'
        : 'عرض معلوماتك الشخصية.',

      button: language === 'EN'
        ? 'View Profile'
        : 'عرض الملف الشخصي',

      path: '/staff-profile',

      allowedRoles: ['Manager', 'Chef', 'Waiter', 'Cleaner']
    },

  ]

  // Show cards according to staff role
  const filteredCards = dashboardCards.filter((card) =>
    card.allowedRoles.includes(staffRole)
  )


  return (

    <>

      {/* Staff Navbar */}

      <StaffNavbar
        language={language}
        setLanguage={setLanguage}
      />


      <div className="staff-dashboard-page">

        <div className="container">

          {/* ================= DASHBOARD HEADING ================= */}

          <div className="staff-dashboard-heading text-center">

            <span className="staff-subtitle">

              {language === 'EN'
                ? 'STAFF PORTAL'
                : 'بوابة الموظفين'}

            </span>


            <h1>

              {language === 'EN'
                ? 'Staff Dashboard'
                : 'لوحة تحكم الموظفين'}

            </h1>


            <p>

              {language === 'EN'
                ? 'Manage orders, menu items, and daily activities.'
                : 'إدارة الطلبات وعناصر القائمة والأنشطة اليومية.'}

            </p>

          </div>


          {/* ================= DASHBOARD CARDS ================= */}

          <div className="row g-4">

            {filteredCards.map((card, index) => (

              <div
                className="col-md-6 col-lg-4"
                key={index}
              >

                <div className="staff-dashboard-card">

                  {/* Card Icon */}

                  <div className="staff-dashboard-icon">

                    <i className={`bi ${card.icon}`}></i>

                  </div>


                  {/* Card Title */}

                  <h3>

                    {card.title}

                  </h3>


                  {/* Card Description */}

                  <p>

                    {card.description}

                  </p>


                  {/* Card Button */}

                  <Link
                    to={card.path}
                    className="staff-dashboard-btn"
                    style={{ textDecoration: 'none' }}
                  >

                    {card.button}

                    <i className="bi bi-arrow-right ms-2"></i>

                  </Link>


                </div>

              </div>

            ))}

          </div>


          {/* ================= LOGOUT ================= */}

          <div className="staff-logout text-center">

            <button
              type="button"
              className="staff-logout-btn"
              onClick={handleLogout}
            >

              <i className="bi bi-box-arrow-right me-2"></i>

              {language === 'EN'
                ? 'Logout'
                : 'تسجيل الخروج'}

            </button>

          </div>


        </div>

      </div>


      {/* Staff Footer */}

      <StaffFooter language={language} />

    </>

  )

}

export default StaffDashboard
