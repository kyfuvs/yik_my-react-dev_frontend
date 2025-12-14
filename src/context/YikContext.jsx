import { createContext, useContext, useEffect, useState } from "react"
import { Get_yik } from "../API/Get_yik"

// 1. Create context
const YikContext = createContext()

// 2. Provider
export function YikProvider({ children }) {
  const [yik, setYik] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [showYikTable, setShowYikTable] = useState(true)
  const [showYikDetail, setShowYikDetail] = useState(false)
  const [yikId, setYikId] = useState(0)


  useEffect(() => {
    Get_yik()
      .then(data => setYik(data))
      .catch(err => setError(err))
      .finally(() => setLoading(false))
  }, [])

  // ⛔ Prevent crash before data loads
  if (yik.length === 0) {
    return <p>Loading...</p>
  }

  return (
    <YikContext.Provider 
    value={{ 
      yik, loading, error,
      showYikTable, setShowYikTable,
      showYikDetail, setShowYikDetail,
      yikId, setYikId
      }}>
      {children}
    </YikContext.Provider>
  )
}

// 3. Custom hook (best practice)
export function useYik() {
  return useContext(YikContext)
}
