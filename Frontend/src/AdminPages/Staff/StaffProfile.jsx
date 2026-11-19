
import { Link } from 'react-router-dom'

import StaffNavbar from './StaffNavbar'
import StaffFooter from './StaffFooter'

function StaffProfile({ language, setLanguage }) {

  const staffName = sessionStorage.getItem('staffName')
  const employeeId = sessionStorage.getItem('employeeId')
  const staffEmail = sessionStorage.getItem('staffEmail')
  const staffRole = sessionStorage.getItem('staffRole')
  const staffWorkTime = sessionStorage.getItem('staffWorkTime')

  return (
    <>

      <StaffNavbar
        language={language}
        setLanguage={setLanguage}
      />

      <div className="staff-dashboard-page">

        <div className="container">

          <div className="staff-dashboard-heading text-center">

            <span className="staff-subtitle">
              {language === 'EN' ? 'STAFF PORTAL' : 'بوابة الموظفين'}
            </span>

            <h1>
              {language === 'EN' ? 'Staff Profile' : 'الملف الشخصي'}
            </h1>

            <p>
              {language === 'EN'
                ? 'View your personal and employment details.'
                : 'عرض معلوماتك الشخصية والوظيفية.'}
            </p>

          </div>

          <div className="row justify-content-center">

            <div className="col-md-7 col-lg-6">

              <div className="staff-dashboard-card">

                <div className="staff-dashboard-icon">
                  <i className="bi bi-person-badge"></i>
                </div>

                <h3>
                  {language === 'EN' ? 'Personal Information' : 'المعلومات الشخصية'}
                </h3>

                <div className="staff-profile-details">

                  <div className="mb-3">
                    <label className="form-label">
                      {language === 'EN' ? 'Name' : 'الاسم'}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={staffName || ''}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      {language === 'EN' ? 'Staff ID' : 'رقم الموظف'}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={employeeId || ''}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      {language === 'EN' ? 'Email' : 'البريد الإلكتروني'}
                    </label>
                    <input
                      type="email"
                      className="form-control"
                      value={staffEmail || ''}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      {language === 'EN' ? 'Role' : 'الوظيفة'}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={staffRole || ''}
                      readOnly
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">
                      {language === 'EN' ? 'Working Time' : 'وقت العمل'}
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={staffWorkTime || ''}
                      readOnly
                    />
                  </div>

                </div>

                <Link
                  to="/staff-dashboard"
                  className="staff-dashboard-btn"
                  style={{ textDecoration: 'none' }}
                >
                  {language === 'EN' ? 'Back to Dashboard' : 'العودة إلى لوحة التحكم'}
                  <i className="bi bi-arrow-right ms-2"></i>
                </Link>

              </div>

            </div>

          </div>

        </div>

      </div>

      <StaffFooter language={language} />

    </>
  )
}

export default StaffProfile
