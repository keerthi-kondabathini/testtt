import { TableCell, TextField } from '@mui/material';
import React from 'react';

const AccordianTextField = ({
  fieldName,
  handleBlur,
  errors,
  touched,
  schema,
  itemTableHead,
  dataItem,
  index,
  setFieldValue
}) => {
  const isNumber = schema[itemTableHead].instance === 'Number';
  const fieldType =
    schema[itemTableHead]?.instance === 'Date'
      ? 'Date'
      : schema[itemTableHead]?.instance === 'Number'
      ? 'number'
      : 'text';
  const inputLabelProps = fieldType === 'date' ? { shrink: true } : {};
  return (
    <>
      <TableCell>
        <TextField
          type={fieldType}
          fullWidth
          label={itemTableHead}
          name={itemTableHead}
          value={dataItem[itemTableHead]}
          onBlur={handleBlur}
          InputLabelProps={inputLabelProps}
          onChange={(e) =>
            setFieldValue(
              // Update the specific item at the given index
              `${fieldName}.${index}.${itemTableHead}`,
              fieldType === 'number' ? Number(e.target.value) : e.target.value
            )
          }
          variant="outlined"
          // error={Boolean(touched[fieldName] && errors[fieldName])}
          // helperText={(touched[fieldName] && errors[fieldName]) || ''}
        />
      </TableCell>
    </>
  );
};

export default AccordianTextField;
