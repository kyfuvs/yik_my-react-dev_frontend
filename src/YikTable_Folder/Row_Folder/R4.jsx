import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R4() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={4}/>
        <Box_in boxId={14}/>
        <Box_in boxId={24}/>
        <Box_in boxId={34}/>
        <Box_in boxId={44}/>
        <Box_in boxId={54}/>
        <Box_in boxId={64}/>
        <Box_in boxId={74}/>
        <Box_in boxId={84}/>
    </div>
  )
}
