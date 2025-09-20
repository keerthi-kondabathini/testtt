import { Box, Button, ListItem, Stack } from '@mui/material'
import React, { useState } from 'react'

const TabsComponent = () => {
    const [activeTab,setActiveTab] = useState('Notifications')
    const tabs = [{
        id:1,
        tabName:"Notifications"
    },{
        id:2,
        tabName:"Todos"
    },{
        id:3,
        tabName:'Notes'
    }]
  return (
    <Stack width={400} direction={'row'} alignItems={'center'} justifyContent={'space-between'} boxShadow={1} bgcolor={'white'} p={1} m={1}>
      {
        tabs.map((each)=>(
            <Button sx={{color:activeTab!==each.tabName ? "gray" :"",fontWeight:'bold'}}  key={each.id} variant={activeTab===each.tabName ? "contained" : ""}  onClick={()=>setActiveTab(each.tabName)}>{each.tabName}</Button>
        ))
      }
    </Stack>
  )
}

export default TabsComponent
