import { Skeleton, TableCell, TableRow } from '@mui/material'
import React from 'react'

const DragContainer = ({ref,style}) => {
  return (
    <TableRow component={'div'} ref={ref} style={style}>
            <TableCell width={'30%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
            <TableCell width={'15%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
            <TableCell width={'15%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
            <TableCell width={'10%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
            <TableCell width={'15%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
            <TableCell width={'15%'}>
                <Skeleton variant="rectangular" width="100%" height={40} />
            </TableCell>
        </TableRow> 
  )
}

export default DragContainer