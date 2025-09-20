import React, { useRef, useState } from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { MobileDatePicker } from '@mui/x-date-pickers/MobileDatePicker';
import { Stack, Tooltip, IconButton, TextField } from '@mui/material';
import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import { updateTaskAsync } from 'src/slices/taskSlice';
import PropTypes from 'prop-types';


const SelectTaskDate = ({ task }) => {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const [dateValue, setDateValue] = useState(task?.due_date || null);
    const [showDatePicker, setShowDatePicker] = useState(false);
    const datePickerRef = useRef(null);



    const formatDate = (dateString) => {
        const date = new Date(dateString);

        const formattedDate = new Intl.DateTimeFormat('en-US', {
            day: 'numeric',
            month: 'short',
        }).format(date);

        return formattedDate;
    }

    const handleDateChange = (newValue) => {
        setDateValue(newValue);
    };

    const handleIconClick = () => {
        setShowDatePicker(true); // Show the date picker
        setTimeout(() => {
            if (datePickerRef.current) {
                datePickerRef.current.focus(); // Focus on the date picker
            }
        }, 0);
    };

    const handleUpdateDate = () => {
        if (dateValue) {
            const data = { due_date: dateValue };
            dispatch(updateTaskAsync({ endPoint: "project_tasks", data: data, id: task.id }));
        }
    }


    return (
        <Stack justifyContent={'flex-start'} alignItems={'center'}>
            {
                task?.due_date ? <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <IconButton sx={{ fontSize: '15px' }} onClick={handleIconClick}>
                        {formatDate(task?.due_date)}
                    </IconButton>

                    <MobileDatePicker
                        label={'date'}
                        value={dateValue}
                        onChange={handleDateChange}
                        onAccept={handleUpdateDate}
                        inputFormat="DD-MM-YYYY"
                        onClose={() => setShowDatePicker(false)}
                        open={showDatePicker}
                        ref={datePickerRef}
                        renderInput={(params) => <TextField
                            {...params}
                            className="custom-date-picker"
                            sx={{ display: 'none' }}
                        />}
                    />


                </LocalizationProvider> : <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <MobileDatePicker
                        label={'date'}
                        value={dateValue}
                        onChange={handleDateChange}
                        onAccept={handleUpdateDate}
                        inputFormat="DD-MM-YYYY"
                        onClose={() => setShowDatePicker(false)}
                        open={showDatePicker}
                        ref={datePickerRef}
                        renderInput={(params) => <TextField
                            {...params}
                            className="custom-date-picker"
                            sx={{ display: 'none' }}
                        />}
                    />

                    <Tooltip arrow placement="top" title={t('Select task due date')} >
                        <IconButton onClick={handleIconClick}>
                            <CalendarTodayOutlinedIcon style={{ height: "14px", width: "1rem" }} />
                        </IconButton>
                    </Tooltip>
                </LocalizationProvider>
            }

        </Stack>
    );
};

SelectTaskDate.displayName = 'SelectTaskDate';

SelectTaskDate.propTypes = {
    task: PropTypes.object.isRequired
};

export default SelectTaskDate;