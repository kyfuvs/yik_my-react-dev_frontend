import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R2() {
  return (
    <div className='flex flex-row'>
        <Box_out boxId={2}/>
        <Box_in boxId={12}/>
        <Box_in boxId={22}/>
        <Box_in boxId={32}/>
        <Box_in boxId={42}/>
        <Box_in boxId={52}/>
        <Box_in boxId={62}/>
        <Box_in boxId={72}/>
        <Box_in boxId={82}/>
    </div>
  )
}
