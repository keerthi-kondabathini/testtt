import React, { useState } from 'react';
import { Box, Tooltip } from '@mui/material';
import { ChromePicker } from 'react-color';
import CustomPopover from '../CustomPopover';

const ColorPickerField = ({ color, onChange, onBlur, title }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handlePopoverOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);

  return (
    <>
      <Tooltip title={title} placement="top">
        <Box
          sx={{
            width: 36,
            height: 36,
            backgroundColor: color
              ? `rgba(${color.r},${color.g},${color.b},${color.a})`
              : '#fff',
            cursor: 'pointer',
            border: '1px solid #ccc',
            borderRadius: 0.5
          }}
          onClick={handlePopoverOpen}
        />
      </Tooltip>
      <CustomPopover
        anchorEl={anchorEl}
        open={open}
        onClose={handlePopoverClose}
      >
        <ChromePicker color={color || ''} onChange={onChange} onBlur={onBlur} />
      </CustomPopover>
    </>
  );
};

export default ColorPickerField;
