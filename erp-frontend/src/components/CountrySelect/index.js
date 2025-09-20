import { styled } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import * as React from 'react';
import { countries } from 'src/constant/constant';

const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiFormHelperText-root': {
    fontSize: '12px',
    fontWeight: '300'
  }
}));

export default function CountrySelect({ onChange, ...rest }) {
  const handleChange = (event, value) => {
    value ? onChange(value.code) : onchange('');
  };
  return (
    <Autocomplete
      fullWidth
      id="country-select"
      options={countries}
      autoHighlight
      getOptionLabel={(option) => option.country}
      onChange={handleChange}
      renderOption={(props, option) => (
        <Box
          component="li"
          sx={{ '& > img': { mr: 2, flexShrink: 0 } }}
          {...props}
        >
          <img
            loading="lazy"
            width="20"
            srcSet={`https://flagcdn.com/w40/${option.code.toLowerCase()}.png 2x`}
            src={`https://flagcdn.com/w20/${option.code.toLowerCase()}.png`}
            alt=""
          />
          {option.country} ({option.code})
        </Box>
      )}
      renderInput={(params) => (
        <CustomTextField
          {...rest}
          {...params}
          inputProps={{
            ...params.inputProps,
            autoComplete: 'new-password' // disable autocomplete and autofill
          }}
        />
      )}
    />
  );
}
