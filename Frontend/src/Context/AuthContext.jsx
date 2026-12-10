
import { createContext, useContext, useState } from 'react'

// Creates the authentication context
const AuthContext = createContext()

// Reads existing authentication data from sessionStorage
function getStoredAuth() {

  const customerToken = sessionStorage.getItem('customerToken')
  const staffToken = sessionStorage.getItem('staffToken')
  const adminToken = sessionStorage.getItem('adminToken')

  // Checks Customer Login
  if (customerToken && sessionStorage.getItem('isLoggedIn') === 'true') {

    const customerData = JSON.parse(
      sessionStorage.getItem('customerData') || '{}'
    )

    return {
      isLoggedIn: true,
      userRole: 'customer',
      token: customerToken,
      user: {
        id: sessionStorage.getItem('customerId'),
        ...customerData
      }
    }
  }

  // Checks Staff Login
  if (staffToken) {
    return {
      isLoggedIn: true,
      userRole: 'staff',
      token: staffToken,
      user: {
        id: sessionStorage.getItem('staffId'),
        name: sessionStorage.getItem('staffName'),
        email: sessionStorage.getItem('staffEmail'),
        employeeId: sessionStorage.getItem('employeeId'),
        staffRole: sessionStorage.getItem('staffRole'),
        workTime: sessionStorage.getItem('staffWorkTime')
      }
    }
  }

  // Checks Admin Login
  if (adminToken) {
    return {
      isLoggedIn: true,
      userRole: 'admin',
      token: adminToken,
      user: null
    }
  }

  // No authenticated user
  return {
    isLoggedIn: false,
    userRole: null,
    token: null,
    user: null
  }
}


// Provides authentication data to the application
export function AuthProvider({ children }) {

  const [auth, setAuth] = useState(getStoredAuth)

  // Handles successful login
  function login(role, data) {

    // Clears previous authentication data
    logoutStorage()

    if (role === 'customer') {

      sessionStorage.setItem('isLoggedIn', 'true')
      sessionStorage.setItem('customerId', data.customerId)
      sessionStorage.setItem('customerToken', data.token)

      // Stores customer profile information
      sessionStorage.setItem(
        'customerData',
        JSON.stringify(data.customer ?? {})
      )

    }

    else if (role === 'admin') {

      sessionStorage.setItem('adminToken', data.token)

    }

    else if (role === 'staff') {

      sessionStorage.setItem('staffId', data.staffId)
      sessionStorage.setItem('staffEmail', data.email)
      sessionStorage.setItem('staffToken', data.token)
      sessionStorage.setItem('staffName', data.name)
      sessionStorage.setItem('employeeId', data.employeeId)
      sessionStorage.setItem('staffRole', data.role)
      sessionStorage.setItem('staffWorkTime', data.workTime)

    }

    // Updates authentication state
    setAuth(getStoredAuth())
  }


  // Updates customer profile information
  function updateUser(updatedUser) {

    const updatedData = {
      ...auth.user,
      ...updatedUser
    }

    // Stores updated customer information
    const { id, ...customerData } = updatedData

    sessionStorage.setItem(
      'customerData',
      JSON.stringify(customerData)
    )

    // Updates authentication state
    setAuth({
      ...auth,
      user: updatedData
    })
  }


  // Clears authentication storage
  function logoutStorage() {

    const keys = [
      'isLoggedIn',
      'customerId',
      'customerToken',
      'customerData',
      'adminToken',
      'staffId',
      'staffEmail',
      'staffToken',
      'staffName',
      'employeeId',
      'staffRole',
      'staffWorkTime'
    ]

    keys.forEach(key => sessionStorage.removeItem(key))
  }


  // Handles logout
  function logout() {

    logoutStorage()

    setAuth({
      isLoggedIn: false,
      userRole: null,
      token: null,
      user: null
    })
  }


  return (
    <AuthContext.Provider
      value={{
        ...auth,
        login,
        logout,
        updateUser
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}


// Custom hook to access authentication context
export function useAuth() {
  return useContext(AuthContext)
}
