
import { createContext, useContext, useState } from 'react'

// Creates the language context
const LanguageContext = createContext()

// Provides language data to the application
export function LanguageProvider({ children }) {

  const [language, setLanguage] = useState('EN')

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

// Custom hook to access language context
export function useLanguage() {
  return useContext(LanguageContext)
}
