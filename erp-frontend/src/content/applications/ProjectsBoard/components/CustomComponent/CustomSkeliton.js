import React from 'react';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import { Box } from '@mui/material';

function CustomSkeliton({ allowSection, allowTask }) {

    if (allowSection) {
        return (
            <Box style={{
                width: "340px",
                minWidth: "340px",
                marginRight: "20px",
                padding: "18px"
            }}>
                <Stack spacing={1}>
                    <Skeleton variant="text" sx={{ fontSize: '20px', width: "99px" }} />
                    <Skeleton variant="rectangular" width={217} height={115} animation={false} />
                    <Skeleton variant="rounded" width={217} height={115} animation={false} />
                </Stack>
            </Box>
        )
    }
    if (allowTask) {
        return (
            <Box sx={{ m: 2, height: "84px" }}>
                <Skeleton variant="rectangular" style={{ height: "100%", borderRadius: '8px' }} animation={false} />
            </Box>
        )
    }
}

export default CustomSkeliton