import { TextField, FormHelperText } from '@mui/material';
import React from 'react';

const CustomTextField = ({
  label,
  value,
  onChange,
  name,
  variant = 'outlined',
  type = 'text',
  inputProps = {},
  touched,
  error,
  InputLabelProps = {}
}) => {
  const showError = touched && error;

  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      name={name}
      type={type}
      variant={variant}
      InputProps={inputProps}
      InputLabelProps={InputLabelProps}
    />
  );
};

export default CustomTextField;
