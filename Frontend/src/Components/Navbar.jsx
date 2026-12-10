
import '../App.css'
import { Link, useLocation } from 'react-router-dom'
import { Collapse } from 'bootstrap'
import { useAuth } from '../Context/AuthContext.jsx'
import { useLanguage } from '../Context/LanguageContext.jsx'

function Navbar() {

  // Gets language from LanguageContext
  const { language, setLanguage } = useLanguage()

  // Gets the current URL
  const location = useLocation()

  // Gets login status from AuthContext
  const { isLoggedIn } = useAuth()

  // Checks current pages
  const isSignupPage = location.pathname === '/signup'
  const isLoginPage = location.pathname === '/login'

  // Closes mobile navbar after selecting an option
  function closeNavbar() {

    const navbar = document.getElementById('navbarNav')

    if (navbar && navbar.classList.contains('show')) {

      const collapse = Collapse.getOrCreateInstance(navbar)

      collapse.hide()

    }

  }

  return (
    <nav className="navbar navbar-expand-lg sticky-top">

      <div className="container-fluid">

        {/* Website name */}
        <Link
          className="navbar-brand"
          to="/"
          onClick={closeNavbar}
        >
          {language === 'EN'
            ? 'Monarch Bistro'
            : 'مونارك بيسترو'}
        </Link>


        {/* Mobile Navbar Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>


        <div className="collapse navbar-collapse" id="navbarNav">

          {/* ================= LEFT SIDE ================= */}

          <ul className="navbar-nav">

            {/* Home */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Home' : 'الرئيسية'}
              </Link>
            </li>


            {/* Rewards */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/rewards"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Rewards' : 'المكافآت'}
              </Link>
            </li>


            {/* Menu */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/menu"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Menu' : 'القائمة'}
              </Link>
            </li>


            {/* Location */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/location"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Location' : 'الموقع'}
              </Link>
            </li>


            {/* Feedback */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/feedback"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Feedback' : 'التقييمات'}
              </Link>
            </li>


            {/* Profile */}
            <li className="nav-item">
              <Link
                className="nav-link"
                to="/profile"
                onClick={closeNavbar}
              >
                {language === 'EN' ? 'Profile' : 'الملف الشخصي'}
              </Link>
            </li>

          </ul>


          {/* ================= RIGHT SIDE ================= */}

          <ul className="navbar-nav ms-auto">

            {/* Login Button */}
            {!isLoggedIn && (
              <li className="nav-item d-flex align-items-center">

                <Link
                  to="/login"
                  className="Loginbtn"
                  onClick={closeNavbar}
                  style={{
                    pointerEvents: isLoginPage ? 'none' : 'auto'
                  }}
                >
                  {language === 'EN'
                    ? 'Login'
                    : 'تسجيل الدخول'}
                </Link>

              </li>
            )}


            {/* Signup Button */}
            {!isLoggedIn && (
              <li className="nav-item d-flex align-items-center">

                <Link
                  to="/signup"
                  className="Signupbtn"
                  onClick={closeNavbar}
                  style={{
                    pointerEvents: isSignupPage ? 'none' : 'auto'
                  }}
                >
                  {language === 'EN'
                    ? 'Signup'
                    : 'إنشاء حساب'}
                </Link>

              </li>
            )}


            {/* Language Dropdown */}
            <li className="nav-item dropdown">

              <a
                className="nav-link dropdown-toggle"
                href="#"
                id="languageDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >

                <i className="bi bi-globe"></i>

                <span>
                  {language}
                </span>

              </a>


              <ul className="dropdown-menu">

                {/* English */}
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => {
                      setLanguage('EN')
                      closeNavbar()
                    }}
                  >
                    {language === 'EN'
                      ? 'English'
                      : 'الإنجليزية'}
                  </button>
                </li>


                {/* Arabic */}
                <li>
                  <button
                    className="dropdown-item"
                    type="button"
                    onClick={() => {
                      setLanguage('AR')
                      closeNavbar()
                    }}
                  >
                    {language === 'EN'
                      ? 'Arabic'
                      : 'العربية'}
                  </button>
                </li>

              </ul>

            </li>

          </ul>

        </div>

      </div>

    </nav>
  )
}

export default Navbar
