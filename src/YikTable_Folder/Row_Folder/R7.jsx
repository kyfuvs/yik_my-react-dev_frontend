import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R7() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={7}/>
        <Box_in boxId={17}/>
        <Box_in boxId={27}/>
        <Box_in boxId={37}/>
        <Box_in boxId={47}/>
        <Box_in boxId={57}/>
        <Box_in boxId={67}/>
        <Box_in boxId={77}/>
        <Box_in boxId={87}/>
    </div>
  )
}
