import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R3() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={3}/>
        <Box_in boxId={13}/>
        <Box_in boxId={23}/>
        <Box_in boxId={33}/>
        <Box_in boxId={43}/>
        <Box_in boxId={53}/>
        <Box_in boxId={63}/>
        <Box_in boxId={73}/>
        <Box_in boxId={83}/>
    </div>
  )
}
