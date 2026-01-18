import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext()

const AuthProvider = ({children}) => {
  const [userDate, setUserDate] = useState(null)

  useEffect(() => {
    setLocalStorage()
    const {employees} = getLocalStorage()
  setUserDate(employees)
  },[]) 
  

  return (
    <div>
      <AuthContext.Provider value={[userDate,setUserDate]}>
        {children }
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider