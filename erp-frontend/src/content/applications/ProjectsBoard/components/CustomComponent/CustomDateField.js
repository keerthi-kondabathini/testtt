import React, { useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { IconButton, TextField, Typography, Box, styled, Stack } from '@mui/material';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';


const CustomDateField = ({ label, value, setDateValue }) => {
    const [selectedDate, setSelectedDate] = useState(null);
    const handleDateChange = (newValue) => {
        setSelectedDate(newValue);
        setDateValue(newValue);
    };
    return (
        <Stack>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <MobileDatePicker
                    label={label}
                    value={value}
                    onChange={handleDateChange}
                    renderInput={(params) => <TextField
                        {...params}
                        className="custom-date-picker"
                        sx={{ display: 'none' }}
                    />}
                    inputFormat="DD-MM-YYYY"
                />

                {selectedDate ? (
                    <Box
                        style={{
                            backgroundColor: 'rgba(0, 0, 0, 0%)',
                            backgroundPosition: 'center center',
                            alignItems: 'center',
                            boxSizing: 'border-box',
                            display: 'flex',
                            justifyContent: 'flex-start',
                            height: '32px',
                            width: '80px',
                            cursor: 'pointer',
                        }}
                        sx={{ marginLeft: 1 }}
                        onClick={() => document.querySelector('.custom-date-picker input').click()}
                        >
                        <Typography variant="body1">
                            {selectedDate.format('DD-MMM')}
                        </Typography>
                    </Box>

                ) : (
                    <Box
                        style={{
                            background: 'rgba(0, 0, 0, 0%)',
                            backgroundPosition: 'center center',
                            border: '1px dashed rgba(0, 0, 0, 0.87)',
                            fill: 'var(--color-icon)',
                            alignItems: 'center',
                            borderRadius: '50%',
                            boxSizing: 'border-box',
                            display: 'flex',
                            justifyContent: 'center',
                            height: '32px',
                            width: '33px',
                            cursor: 'pointer'
                        }}
                        sx={{ marginLeft: 1 }}
                        onClick={() => document.querySelector('.custom-date-picker input').click()}
                    >
                        <CalendarTodayOutlinedIcon style={{ height: "16px", width: "1rem" }} />
                    </Box>

                )}
            </LocalizationProvider>
        </Stack>
    );
};

export default CustomDateField;