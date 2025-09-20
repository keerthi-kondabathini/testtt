import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select
} from '@mui/material';
import React from 'react';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
    }
  }
};

const SelectBoxFieldWithLabel = ({
  label,
  value,
  options,
  error = null,
  touched = null,
  disabled = true,
  onChange,
  onBlur,
  name
}) => {
  // Check if touched and error are present
  const hasError = touched && error;

  return (
    <FormControl fullWidth error={Boolean(touched && error)}>
      <InputLabel id={`${name}Label`}>{label}</InputLabel>
      <Select
        labelId={`${name}_Label`}
        value={value}
        label={label}
        name={name}
        onBlur={onBlur}
        onChange={onChange}
        disabled={disabled}
        MenuProps={MenuProps}
      >
        {options.map((option, index) => (
          <MenuItem value={option.value} key={`${name}_${index}`}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
      {touched && error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default SelectBoxFieldWithLabel;
