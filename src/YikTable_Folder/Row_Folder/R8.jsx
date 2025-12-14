import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R8() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={8}/>
        <Box_in boxId={18}/>
        <Box_in boxId={28}/>
        <Box_in boxId={38}/>
        <Box_in boxId={48}/>
        <Box_in boxId={58}/>
        <Box_in boxId={68}/>
        <Box_in boxId={78}/>
        <Box_in boxId={88}/>
    </div>
  )
}
