import React, { useState, useEffect } from 'react'
import { useYik } from "../context/YikContext"
// import { Get_yik } from '../API/Get_yik'
import R0 from './Row_Folder/R0'
import R1 from './Row_Folder/R1'
import R2 from './Row_Folder/R2'
import R3 from './Row_Folder/R3'
import R4 from './Row_Folder/R4'
import R5 from './Row_Folder/R5'
import R6 from './Row_Folder/R6'
import R7 from './Row_Folder/R7'
import R8 from './Row_Folder/R8'

export default function YikTable() {
  // const { yik} = useYik()
  // const [yik, setYik] = useState([])

  // useEffect(() => {
  //   Get_yik().then(data => setYik(data))
  // }, [])

  // ⛔ Prevent crash before data loads
  // if (yik.length === 0) {
  //   return <p>Loading...</p>
  // }

  // const { id, name } = yik[11-1]

  return (
     <div className="flex flex-col items-center justify-center min-h-screen">

      {/* <h1>YikTable</h1>
      <p>{id} - {name}</p> */}
      <R0 />
      <R1 />
      <R2 />
      <R3 />
      <R4 />
      <R5 />
      <R6 />
      <R7 />
      <R8 />
    </div>
  )
}
