import React from 'react';
import { Grid } from '@mui/material';

const CustomGrid = (
  { md = 12,
    xs = 12,
    gap,
    children,
    color,
    padding,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    justifyContent= 'flex-start',
    alignItems='flex-start'}) => {
      
  return (
    <Grid
      container
      item
      md={md}
      xs={xs}
      gap={gap}
      sx={{ backgroundColor: color }}
      p={padding}
      justifyContent={justifyContent}
      alignItems={alignItems}
      marginTop={marginTop}
      marginBottom={marginBottom}
      marginLeft={marginLeft}
      marginRight={marginRight}
    >
      {children}
    </Grid>
  );
};


export default CustomGrid;