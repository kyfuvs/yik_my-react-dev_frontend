import React from 'react'
import Box_Empty from '../Box_Folder/Box_Empty'
import Box_out from '../Box_Folder/Box_out'
import Box_in from '../Box_Folder/Box_in'


export default function R0() {
  return (
    <div className='flex flex-row'>
        {/* <h1>R0</h1> */}
        <Box_Empty/>
        <Box_out boxId={1}/>
        <Box_out boxId={2}/>
        <Box_out boxId={3}/>
        <Box_out boxId={4}/>
        <Box_out boxId={5}/>
        <Box_out boxId={6}/>
        <Box_out boxId={7}/>
        <Box_out boxId={8}/>
        {/* <Box_in boxId={1}/> */}

    </div>
  )
}
