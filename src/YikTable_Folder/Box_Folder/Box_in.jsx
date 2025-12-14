import React from 'react'
import styles from './Box_in.module.css'
// import { useYik } from "../context/YikContext"
import { useYik } from "../../context/YikContext"

export default function Box_in({boxId }) {
    const {yik, setShowYikTable, setShowYikDetail, setYikId} = useYik()
    const {name,image} = yik[boxId-1]

    const handleClick = (boxId) => {
        setShowYikTable(false)
        setShowYikDetail(true)
        setYikId(boxId)
    }
  return (
    <div 
    className={`${styles["box-in-hover"]} flex flex-row justify-content-center align-items-center border border-blue-500`}
    style={{ width: "150px", height: "67px", fontSize: "18px", backgroundColor: "black" }}
    onClick={() => {handleClick(boxId)}}
>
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
    <div
      style={{
        writingMode: "vertical-rl",
        textOrientation: "upright",
        letterSpacing: "0.4rem",
        fontSize: "22px",
        color: "deepskyblue",
        textAlign: "center",
      }}
    >
      {name}
    </div>
  </div>
</div>
  )
}
