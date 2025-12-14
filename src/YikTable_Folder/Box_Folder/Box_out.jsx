import React from 'react'
import { useYik } from "../../context/YikContext"
// import styles from './Box_out.module.css'

export default function Box_out({boxId }) {
    const {yik} = useYik()
    const {name, image} = yik[boxId-1]
  return (
  <div
    className="flex flex-row justify-content-start align-items-center border border-blue-500 "
    style={{ width: "150px", height: "67px", 
        fontSize: "22px", 
        backgroundColor: "black" }}
    >
 
      {/* 50% TEXT AREA */}
        <div 
            style={{
            width: "50%",
            minWidth: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
            }}
        >
            {name}
        </div>

      {/* 50% IMG AREA */}
        <div 
            style={{
            width: "50%",
            minWidth: "50%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
            }}
        >
            <img
                src={`/images/yik_images/${image}.png`}
                alt={name}
                width={40}

                />
        </div>

      
      
    </div>

  )
}
