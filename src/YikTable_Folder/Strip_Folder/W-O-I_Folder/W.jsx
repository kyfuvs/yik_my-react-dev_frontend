import React from 'react'
import { useYik } from '../../../context/YikContext'
import Wrong_code from './W-O-I_Fn/Wrong_code'

export default function W({code}) {
    const { yik, setYikId } = useYik()
    const w_code = Wrong_code(code)
    const {name} = yik[w_code-1]
    const image = w_code
    const handleClick = () => {
        setYikId(w_code)
    }
  return (
    <div className='px-2 flex flex-col align-center items-center cursor-pointer' 
         onClick={handleClick}
    >
    <h5>{w_code}-{name}</h5>

    
    <img
        src={`/images/yik_images/${image}.png`}
        alt={image}
        width={80}
    /> 
     <h5>錯卦</h5>
    </div>
  )
}
