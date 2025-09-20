import { Skeleton, TableCell, TableRow } from '@mui/material';
import React from 'react';

const SectionSkeleton = () => {
    return (
        <TableRow>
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

export default SectionSkeleton;


{/* <TableRow>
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
        </TableRow> */}