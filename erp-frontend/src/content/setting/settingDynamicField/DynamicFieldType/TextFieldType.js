import { TableCell, TextField, InputLabel } from '@mui/material';
import React from 'react';

const TextFieldType = ({
  fieldValue,
  fieldName,
  handleBlur,
  errors,
  touched,
  selectdTargetFiledName,
  dataItem,
  index,
  setFieldValue
}) => {
  const isNumber = selectdTargetFiledName?.instance === 'Number';
  const fieldType =
    selectdTargetFiledName?.instance === 'Date'
      ? 'Date'
      : selectdTargetFiledName?.instance === 'Number'
      ? 'number'
      : 'text';
  const inputLabelProps = fieldType === 'date' ? { shrink: true } : {};
  // console.log('types', isNumber, fieldType, inputLabelProps);
  return (
    <>
      <InputLabel id={dataItem.fieldValue}>{fieldName}</InputLabel>
      <TextField
        type={fieldType}
        fullWidth
        label={dataItem.payload.fieldValue}
        name={dataItem.payload.fieldValue}
        value={dataItem.payload?.fieldValue}
        onBlur={handleBlur}
        InputLabelProps={inputLabelProps}
        onChange={(e) => {
          setFieldValue(
            // Update the specific item at the given index
            `data[${index}].payload.${fieldValue}`,
            fieldType === 'number' ? Number(e.target.value) : e.target.value
          );
        }}
        variant="outlined"
        // error={Boolean(touched[fieldName] && errors[fieldName])}
        // helperText={(touched[fieldName] && errors[fieldName]) || ''}
      />
    </>
  );
};

export default TextFieldType;
