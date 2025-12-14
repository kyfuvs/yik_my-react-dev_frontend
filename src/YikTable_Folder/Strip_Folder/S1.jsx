import React from 'react'

export default function S1({code,s_1}) {
    const strip = s_1
    const codeStr = String(code ?? '').padStart(6, '0')
    const s = codeStr[5]

    // const s = String(code)[5]
    // const s=code[5]
    const s_left=strip.slice(0,2)
    const s_right=strip.slice(3,)

  return (
    <div className='flex flex-row mx-4 px-4'>
   
        {/* <p>{s6_left}-{s6}-{s6_right}</p> */}
        {/* <div>s:{s}</div> */}
        <h5 className='px-3 text-xl'>{s_left}</h5>
        <div>
            {s==='1' &&<img
            src={`/images/yik_images/M.png`}
            alt={s}
            width={150}
            />}

            {s==='0' &&<img
            src={`/images/yik_images/F.png`}
            alt={s}
            width={150}
            />}
        </div>
        <h5 className='px-3 text-xl'>{s_right}</h5>
    </div>
  )
}
