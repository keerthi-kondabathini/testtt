import React from 'react'
import { TextField } from "@mui/material"
import { useState, useEffect } from 'react';

function TaskName({ name, updateName }) {
    const [Border, setBorder] = useState(true);
    const [Name, setName] = useState(name)

    //state update
    useEffect(() => { setName(name) }, [name])
    const handleLeave = () => {
        setBorder(false)
        updateName({ name: Name })
    }

    return (
        <TextField
            fullWidth
            onMouseLeave={handleLeave}
            onMouseEnter={() => setBorder(true)}
            style={{ padding: Border ? '0px' : '13px 14px' }}
            variant={Border ? "outlined" : "standard"}
            autoFocus={true}
            InputProps={{
                disableUnderline: !Border,
                style: {
                    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Helvetica, Arial, sans-serif',
                    fontSize: '24px',
                    fontWeight: 500,
                    lineHeight: '32px'
                }
            }}
            value={Name}
            onChange={(e) => setName(e.target.value)}
        />
    )
}

export default TaskName