import { Autocomplete, TextField } from '@mui/material';
import React from 'react';

const CustomAutoCompleteField = ({
  multiple = false,
  options = [],
  value = null,
  inputValue = '',
  onChange,
  fullWidth = true,
  onInputChange,
  loading = false,
  sx = {},
  isOptionEqualToValue = (option, value) => option === value,
  getOptionLabel = (option) => option,
  renderInput = (params) => (
    <TextField
      {...params}
      label="Custom AutoComplete"
      variant="outlined"
      fullWidth
    />
  )
}) => {
  return (
    <Autocomplete
      fullWidth={fullWidth}
      multiple={multiple}
      options={options}
      value={value || null}
      inputValue={inputValue}
      onChange={onChange}
      onInputChange={onInputChange}
      loading={loading}
      isOptionEqualToValue={isOptionEqualToValue}
      getOptionLabel={getOptionLabel}
      renderInput={renderInput}
    />
  );
};

export default CustomAutoCompleteField;

// import { Autocomplete, TextField } from '@mui/material';
// import { useFormikContext } from 'formik';
// import React from 'react';
// import useAutoCompleteQuery from 'src/hooks/useAutoCompleteQuery';

// const CustomAutoCompleteField = ({
//   fieldName,
//   label,
//   schema,
//   name,
//   isMultiple,
//   value,
//   endPoint,
//   onChange
// }) => {
//   const { setFieldValue } = useFormikContext();
//   const { query, setQuery, options, loading, fieldShow } = useAutoCompleteQuery(
//     {
//       fieldName,
//       schema,
//       value,
//       endPoint,
//       isMultiple
//     }
//   );
//   return (
//     <Autocomplete
//       disablePortal
//       multiple={isMultiple}
//       options={options}
//       value={value || (isMultiple ? [] : null)}
//       inputValue={query}
//       onChange={onChange}
//       onInputChange={(event, value) => setQuery(value)}
//       loading={loading}
//       isOptionEqualToValue={(option, value) => option?.id === value?.id}
//       getOptionLabel={(option) => (option ? option?.[fieldShow] : '')}
//       renderInput={(params) => (
//         <TextField
//           {...params}
//           label={label}
//           inputProps={{ ...params.inputProps, name }}
//         />
//       )}
//     />
//   );
// };

// export default CustomAutoCompleteField;
