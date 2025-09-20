import React from 'react';
import CustomTextField from '../CustomFields/CustomTextField';
import { Tooltip, IconButton, InputAdornment } from '@mui/material';
import { Info } from '@mui/icons-material';
import CustomSelectField from '../CustomFields/CustomSelectField';

const getOptions = (schema, header) => {
  if (schema?.[header]?.enumValues?.length > 0) {
    return schema[header].enumValues;
  } else if (schema?.[header]?.instance === 'Boolean') {
    return ['Yes', 'No'];
  }
  return [];
};

const RenderInputCell = ({
  item,
  rowIndex,
  header,
  fieldErrors,
  schema,
  handleChange
}) => {
  const options = getOptions(schema, header);

  // Find field-specific errors
  const errors = fieldErrors?.find(
    (error) => error.fieldName === header
  )?.errors;
  const error = errors?.find((err) => err.rowIndex === rowIndex);

  const baseProps = {
    variant: 'standard',
    size: 'small',
    // value: item[header] !== undefined ? item[header] : '',
    onChange: (e) => handleChange(e, rowIndex, header),
    error: Boolean(error),
    touched: true,
    InputProps: {
      disableUnderline: true,
      sx: {
        borderRadius: '0 !important'
      },
      endAdornment: error && (
        <InputAdornment position="end">
          <Tooltip title="Item not found!">
            <IconButton size="small" color="error" edge="end">
              <Info fontSize="inherit" />
            </IconButton>
          </Tooltip>
        </InputAdornment>
      )
    }
  };

  return options.length > 0 ? (
    <CustomSelectField
      options={options}
      {...baseProps}
      value={
        (['Yes', 'yes', 'Y', 'y'].includes(item[header])
          ? 'Yes'
          : ['No', 'no', 'N', 'n'].includes(item[header])
          ? 'No'
          : item[header]) || ''
      }
    />
  ) : (
    <CustomTextField {...baseProps} value={item[header]} />
  );
};

export default RenderInputCell;
