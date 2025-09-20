import { Chip } from '@mui/material';
import React from 'react'

const Pill = ({label, color, bgcolor}) => {
  return (
    <Chip
      label={label} 
      color={color} 
      sx={{
        borderRadius: '50px',
        padding: '0 3px', 
        fontSize: '12px', 
        height: '20px',
        margin: '2px 2px',
        bgcolor: bgcolor
      }}
    />
  )
}

export default Pill;