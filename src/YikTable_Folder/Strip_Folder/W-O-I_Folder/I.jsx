import React from 'react'
import Inter_code from './W-O-I_Fn/Inter_code'
import { useYik } from '../../../context/YikContext'

export default function I({code}) {
    const {yik} = useYik()
    const i_code = Inter_code(code)
    const {name}= yik[i_code -1]
    const image = i_code

  return (
     <div className='px-2 flex flex-col align-center items-center cursor-pointer' 
         onClick={()=>setYikId(i_code)}
    >
    <h5>{i_code}-{name}</h5>
   
    <img
        src={`/images/yik_images/${image}.png`}
        alt={image}
        width={80}
    /> 
     <h5>互卦</h5>
    </div>
  )
}
