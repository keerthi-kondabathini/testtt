import React from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  Box,
  Chip,
  MenuItem
} from '@mui/material';

const MultiSelect = ({
  name,
  value,
  onChange,
  options,
  label,
  error = null,
  touched = null
}) => {
  // console.log(options, 'FormControloptions');
  return (
    <FormControl fullWidth variant="outlined" error={touched && !!error}>
      <InputLabel id={`${name}-label`}>{label}</InputLabel>
      <Select
        name={name}
        multiple
        value={value || []}
        onChange={onChange}
        labelId={`${name}-label`}
        label={label}
        // renderValue={(selected) => (
        //   // <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
        //     {selected.map((val) => (
        //       <Chip key={val} label={val} style={{ margin: 2 }} />
        //     ))}
        //   // </Box>
        // )}
      >
        {options?.map((option, index) => (
          <MenuItem key={`option_${index}`} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default MultiSelect;
