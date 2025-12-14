import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R6() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={6}/>
        <Box_in boxId={16}/>
        <Box_in boxId={26}/>
        <Box_in boxId={36}/>
        <Box_in boxId={46}/>
        <Box_in boxId={56}/>
        <Box_in boxId={66}/>
        <Box_in boxId={76}/>
        <Box_in boxId={86}/>
    </div>
  )
}
