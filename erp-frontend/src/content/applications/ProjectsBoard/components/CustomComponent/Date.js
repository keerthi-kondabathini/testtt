import * as React from 'react';
import { useState, useEffect } from 'react';
import {
    Box,
    styled,
    Typography,
    ClickAwayListener
} from '@mui/material';

import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import moment from 'moment';

let DateWrapper = styled(Box)(
    ({ theme }) => `
    .react-datepicker__header {
        text-align: center;
        border-top-left-radius: 0.3rem;
        padding: 18px 0;
        position: relative;
        background: white
    `
);

const StyledSideBox = styled(Box)(({ theme }) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "flex-start",
    border: "1px solid #edeae9",
    borderRadius: "7px",
    cursor: "pointer",
    padding: "4px 8px 4px 13px",
    '&:hover': {
        background: "#f0f0f0",
    },
}));

const StyledParentBox = styled(Box)(({ theme }) => ({
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "flex-start",
    borderRadius: "7px",
    cursor: "pointer",
    padding: "4px 8px 4px 13px",
    '&:hover': {
        background: "#f0f0f0",
    },
}));

const StyledBox = styled(Box)(({ theme }) => ({
    background: "rgb(0 0 0 / 0%)",
    backgroundPosition: 'center center',
    border: "1px dashed rgba(0, 0, 0, 0.87)",
    fill: 'var(--color-icon)',
    alignItems: 'center',
    borderRadius: '50%',
    boxSizing: 'border-box',
    display: 'inline-flex',
    justifyContent: 'center',
    height: "32px",
    width: "33px",
    cursor: "pointer"
}));

const StyledDateBox = styled(Box)(({ theme }) => ({
    background: "rgb(0 0 0 / 0%)",
    backgroundPosition: 'center center',
    border: "1px solid rgba(0, 0, 0, 0.87)",
    fill: 'var(--color-icon)',
    alignItems: 'center',
    borderRadius: '50%',
    boxSizing: 'border-box',
    display: 'inline-flex',
    justifyContent: 'center',
    height: "34px",
    width: "34px",
    cursor: "pointer"
}));

function ButtonDatePicker({ setValue, visible, onClose }) {
    const [startDate, setStartDate] = useState(new Date());
    const changeDate = (date) => {
        setValue(date);
        setStartDate(date);
        onClose();
    };

    return (
        <Box
            display={visible ? 'block' : 'none'}
            position="absolute"
            zIndex={1}
            backgroundColor="white"
        >
            <DateWrapper>
                <DatePicker
                    selected={startDate}
                    inline
                    onChange={(date) => changeDate(date)}
                />
            </DateWrapper>
        </Box>
    );
}

export default function PickerWithButtonField({
    updateDate,
    taskDate = null,
    sideDrawer,
    newDate,
    setDateValue
}) {
    const [value, setValue] = useState(null);
    const [datepickerVisible, setDatePickerVisible] = useState(false);
    const [staticDate, setStaticDate] = useState(false);

    const toggleDatePicker = () => {
        setDatePickerVisible(false);
    };

    useEffect(() => {
        if (newDate && value) {
            let dateValue = moment(value).format('DD-MMM');
            setStaticDate(dateValue);
            setDateValue(value);

        } else if (value) {
            updateDate({ due_date: value });
        }
    }, [value, newDate]);

    const noDueDate = () => (
        <ClickAwayListener onClickAway={toggleDatePicker}>
            <Box onClick={() => setDatePickerVisible(true)}>
                <StyledBox>
                    <CalendarTodayOutlinedIcon
                        style={{ height: "16px", width: "1rem" }}
                    />
                </StyledBox>
                <ButtonDatePicker
                    setValue={setValue}
                    visible={datepickerVisible}
                    onClose={toggleDatePicker}
                />
            </Box>
        </ClickAwayListener>
    );

    if (newDate) {
        return (staticDate ? (
            <ClickAwayListener onClickAway={toggleDatePicker}>
                <StyledParentBox onClick={() => setDatePickerVisible(true)}>
                    <Typography sx={{ position: 'relative', cursor: 'pointer' }}>
                        {staticDate}
                    </Typography>
                    <ButtonDatePicker
                        setValue={setValue}
                        visible={datepickerVisible}
                        onClose={toggleDatePicker}
                    />
                </StyledParentBox>
            </ClickAwayListener>
        ) : (
            noDueDate()
        ));
    }

    if (taskDate) {
        let dateValue = moment(taskDate).format('DD-MMM');
        return (
            <>
                {sideDrawer ? (
                    <ClickAwayListener onClickAway={toggleDatePicker}>
                        <StyledSideBox onClick={() => setDatePickerVisible(true)}>
                            <StyledDateBox>
                                <CalendarTodayOutlinedIcon style={{ height: "18px", width: "2rem" }} />
                            </StyledDateBox>
                            <Typography marginLeft={2}>{dateValue}</Typography>
                            <ButtonDatePicker
                                setValue={setValue}
                                visible={datepickerVisible}
                                onClose={toggleDatePicker}
                            />
                        </StyledSideBox>
                    </ClickAwayListener>
                ) : (
                    <ClickAwayListener onClickAway={toggleDatePicker}>
                        <StyledParentBox onClick={() => setDatePickerVisible(true)}>
                            <Typography sx={{ position: 'relative', cursor: 'pointer' }}>
                                {dateValue}
                            </Typography>
                            <ButtonDatePicker
                                setValue={setValue}
                                visible={datepickerVisible}
                                onClose={toggleDatePicker}
                            />
                        </StyledParentBox>
                    </ClickAwayListener>
                )}
            </>
        );
    } else {
        return (
            <>
                {sideDrawer ? (
                    <ClickAwayListener onClickAway={toggleDatePicker}>
                        <StyledSideBox onClick={() => setDatePickerVisible(true)}>
                            <StyledBox>
                                <CalendarTodayOutlinedIcon style={{ height: "16px", width: "1rem" }} />
                            </StyledBox>
                            <Typography marginLeft={2}>No Due Date</Typography>
                            <ButtonDatePicker
                                setValue={setValue}
                                visible={datepickerVisible}
                                onClose={toggleDatePicker}
                            />
                        </StyledSideBox>
                    </ClickAwayListener>
                ) : (
                    noDueDate()
                )}
            </>
        );
    }
}
