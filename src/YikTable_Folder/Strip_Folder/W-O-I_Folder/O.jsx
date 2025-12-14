import React from 'react'
import { useYik } from '../../../context/YikContext'
import Opposition_code from './W-O-I_Fn/Opposition_code'

export default function O({code}) {
    const { yik, setYikId } = useYik()
    const o_code = Opposition_code(code)
    const {name} = yik[o_code-1]
    const image = o_code
  return (
    
       <div className='flex flex-col align-center items-center cursor-pointer'
         onClick={()=>setYikId(o_code)}
    >
         <h5>{o_code}-{name}</h5>
        
        
        <img
            src={`/images/yik_images/${image}.png`}
            alt={image}
            width={80}
        />
        <h5>综卦</h5>
    </div>
    
  )
}
