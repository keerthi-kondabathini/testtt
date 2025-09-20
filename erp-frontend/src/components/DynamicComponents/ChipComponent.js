import { Chip } from '@mui/material';
import React from 'react';

const ChipComponent = ({ id = null, value, ...props }) => {
  return <Chip label={value} {...props} />;
};

export default ChipComponent;
