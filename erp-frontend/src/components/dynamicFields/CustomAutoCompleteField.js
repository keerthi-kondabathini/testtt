import { Autocomplete, TextField } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import useAutoCompleteQuery from 'src/hooks/useAutoCompleteQuery';

const CustomAutoCompleteField = ({
  fieldName,
  label,
  schema,
  name,
  isMultiple,
  value,
  endPoint,
  onChange
}) => {
  const { setFieldValue } = useFormikContext();
  const { query, setQuery, options, loading, fieldShow } = useAutoCompleteQuery(
    {
      fieldName,
      schema,
      value,
      endPoint,
      isMultiple
    }
  );
  return (
    <Autocomplete
      disablePortal
      multiple={isMultiple}
      options={options}
      value={value || (isMultiple ? [] : null)}
      inputValue={query}
      onChange={onChange}
      onInputChange={(event, value) => setQuery(value)}
      loading={loading}
      isOptionEqualToValue={(option, value) => option?.id === value?.id}
      getOptionLabel={(option) => (option ? option?.[fieldShow] : '')}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          inputProps={{ ...params.inputProps, name }}
        />
      )}
    />
  );
};

export default CustomAutoCompleteField;
