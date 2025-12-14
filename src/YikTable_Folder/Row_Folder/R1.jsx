import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R1() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={1}/>
        <Box_in boxId={11}/>
        <Box_in boxId={21}/>
        <Box_in boxId={31}/>
        <Box_in boxId={41}/>
        <Box_in boxId={51}/>
        <Box_in boxId={61}/>
        <Box_in boxId={71}/>
        <Box_in boxId={81}/>
    </div>
  )
}
