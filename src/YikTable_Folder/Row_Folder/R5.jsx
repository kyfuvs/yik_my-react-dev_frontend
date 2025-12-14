import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R5() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={5}/>
        <Box_in boxId={15}/>
        <Box_in boxId={25}/>
        <Box_in boxId={35}/>
        <Box_in boxId={45}/>
        <Box_in boxId={55}/>
        <Box_in boxId={65}/>
        <Box_in boxId={75}/>
        <Box_in boxId={85}/>
    </div>
  )
}
