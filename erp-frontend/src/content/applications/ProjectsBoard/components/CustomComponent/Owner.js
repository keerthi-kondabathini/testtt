import React from 'react';
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined';
import {
    Box
} from '@mui/material';

function Owner() {
    const noAvailableAssignee = () => {
        return (
            <Box style={{
                background: "rgba(0, 0, 0, 0%)",
                backgroundPosition: 'center center',
                border: "1px dashed rgba(0, 0, 0, 0.87)",
                fill: 'var(--color-icon)',
                alignItems: 'center',
                borderRadius: '50%',
                boxSizing: 'border-box',
                display: 'flex',
                justifyContent: 'center',
                height: "32px",
                width: "33px",
                cursor: "pointer",
            }}>
                <PersonOutlinedIcon
                    fontSize="small"
                />
            </Box>
        )
    }
    return (
        noAvailableAssignee()
    )
}

export default Owner