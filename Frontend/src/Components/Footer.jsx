
import '../App.css'
import { Link } from 'react-router-dom'
import { useLanguage } from '../Context/LanguageContext.jsx'

function Footer() {

  const { language } = useLanguage()

  return (

    <footer className="bg-dark pt-5 pb-4">

      <div className="container text-center text-md-start">

        <div className="row">

          <div className="col-4 col-md-4">

            <h5>
              {language === 'EN'
                ? 'Monarch Bistro'
                : 'مونارك بيسترو'}
            </h5>

            <p>
              {language === 'EN'
                ? 'Good food, good coffee, and a good atmosphere.'
                : 'طعام لذيذ، قهوة رائعة، وأجواء مميزة.'}
            </p>

          </div>


          <div className="col-4 col-md-4 MenuLinks">

            <h5>
              {language === 'EN'
                ? 'Quick Links'
                : 'روابط سريعة'}
            </h5>

            {/* Home */}
            <p>
              <Link
                to="/"
                className="text-light text-decoration-none"
              >
                {language === 'EN' ? 'Home' : 'الرئيسية'}
              </Link>
            </p>

            {/* Rewards */}
            <p>
              <Link
                to="/rewards"
                className="text-light text-decoration-none"
              >
                {language === 'EN' ? 'Rewards' : 'المكافآت'}
              </Link>
            </p>

            {/* Login */}
            <p>
              <Link
                to="/login"
                className="text-light text-decoration-none"
              >
                {language === 'EN' ? 'Login' : 'تسجيل الدخول'}
              </Link>
            </p>

            {/* Signup */}
            <p>
              <Link
                to="/signup"
                className="text-light text-decoration-none"
              >
                {language === 'EN' ? 'Signup' : 'إنشاء حساب'}
              </Link>
            </p>

          </div>


          <div className="col-4 col-md-4 CafeLinks">

            <h5>
              {language === 'EN'
                ? 'Contact'
                : 'تواصل معنا'}
            </h5>

            <p>
              {language === 'EN'
                ? '📍 XXXXXXXXXXXXXXX'
                : '📍 XXXXXXXXXXXXXXX'}
            </p>

            <p>
              📞 +XX XXX XXXXXXX
            </p>

            <p>
              ✉️ XXXX@XXXXXXXXXX.XXX
            </p>

          </div>

        </div>


        <hr />


        <div className="text-center">

          <p className="mb-0">
            {language === 'EN'
              ? '© 2026 Monarch Bistro. All Rights Reserved.'
              : '© 2026 مونارك بيسترو. جميع الحقوق محفوظة.'}
          </p>

        </div>

      </div>

    </footer>

  )
}

export default Footer
