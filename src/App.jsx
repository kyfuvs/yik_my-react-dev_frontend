// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { useYik } from "./context/YikContext"
import YikTable from "./YikTable_Folder/YikTable"
import YikDetail from "./YikTable_Folder/YikDetail"
import YikTable_List from "./YikTable_Folder/YikTable_List"

function App() {
  const { showYikTable, showYikDetail } = useYik()
  

  return (
    <div>
      {/* <h1 className="text-3xl font-bold text-green-600">
        Tailwind is working
      </h1> */}

      {showYikTable && <YikTable />}
      {showYikDetail && <YikDetail />}
      {/* <YikTable_List /> */}
    </div>
  )
}

export default App
