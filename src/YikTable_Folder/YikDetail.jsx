import React from 'react'
import { useYik } from '../context/YikContext'
import S1 from './Strip_Folder/S1'
import S2 from './Strip_Folder/S2'
import S3 from './Strip_Folder/S3'
import S4 from './Strip_Folder/S4'
import S5 from './Strip_Folder/S5'
import S6 from './Strip_Folder/S6'
import W from './Strip_Folder/W-O-I_Folder/W'
import O from './Strip_Folder/W-O-I_Folder/O'
import I from './Strip_Folder/W-O-I_Folder/I'

export default function YikDetail() {
    const { yik,setShowYikTable, setShowYikDetail, yikId, setYikId } = useYik()
    const {name,image,main,main_1, main_2,code,s_1,s_2,s_3,s_4,s_5,s_6} = yik[yikId-1]
    const codeStr = String(code ?? '').padStart(6, '0')
    const handleBack = () => {
        setShowYikTable(true)
        setShowYikDetail(false)
        // setYikId(null)
    }
    
  return (
    <div 
    className='mt-2'
    style={{backgroundColor:'black'}}
    >
        <div className='flex flex-row align-center items-center' >
            <div
            onClick={handleBack}
            style={{fontSize:'28px'}}
            className='bg-blue-800 inline-block px-5  border border-r-2 rounded-md cursor-pointer'
            >
                ⬅
            </div>
            <h3 className='px-3 text-3xl font-bold'>{main}</h3>
        </div>
           
        <h2 className="text-2xl font-bold mb-2">
            {yikId}-{name}-{codeStr}
        </h2>
        <div className='flex flex-row'>
            <img
            src={`/images/yik_images/${image}.png`}
            alt={name}
            width={80}
           />
           <div className='px-3'>
            <h4 className="text-2xl font-bold">
                <b style={{color:'orange'}}>彖曰:</b> {main_1}
            </h4>
            <h5 className="text-xl font-bold">
                <b style={{color:'violet'}}>象曰：</b>{main_2}
            </h5>
           </div>
        </div>

        {/* strip row */}
           <div className='flex flex-row'>
            <div>
              <h1 className='text-5xl' style={{color:'black'}}>Empty Box   Box</h1>
            </div>
             <div>
                <S6 code={code} s_6={s_6}/>
                <S5 code={code} s_5={s_5}/>
                <S4 code={code} s_4={s_4}/>
                <S3 code={code} s_3={s_3}/>
                <S2 code={code} s_2={s_2}/>
                <S1 code={code} s_1={s_1}/>
            </div>
        </div>

        {/* W-O-I row */}
        <div className='flex flex-row'>
            <W code={codeStr}/>
            <O code={codeStr}/>
            <I code={codeStr}/>
            {/* <W yik={yik} code={code} setYikId={setYikId}/> */}
            {/* <O yik={yik} code={code} setYikId={setYikId}/> */}
            {/* <I yik={yik} code={code} setYikId={setYikId}/> */}
        </div>
       
    </div>
  )
}
