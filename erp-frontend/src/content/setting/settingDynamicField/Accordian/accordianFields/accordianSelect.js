import {
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TableCell
} from '@mui/material';
import React from 'react';

const AccordianSelect = ({
  fieldName,
  handleBlur,
  errors,
  touched,
  itemTableHead,
  dataItem,
  index,
  setFieldValue,
  enumValues
}) => {
  return (
    <>
      <TableCell>
        <FormControl
          fullWidth
          // error={Boolean(touched[itemTableHead] && errors[itemTableHead])}
        >
          <InputLabel id={itemTableHead}>{itemTableHead}</InputLabel>
          {enumValues.length > 0 ? (
            <Select
              labelId={itemTableHead}
              name={itemTableHead}
              label={itemTableHead}
              onBlur={handleBlur}
              value={dataItem[fieldName]}
              onChange={(e) =>
                setFieldValue(
                  `${fieldName}.${index}.${itemTableHead}`,
                  e.target.value
                )
              }
            >
              {enumValues.map((enumValue, index) => (
                <MenuItem key={`${index}_${enumValue}`} value={enumValue}>
                  {enumValue}
                </MenuItem>
              ))}
            </Select>
          ) : (
            <Select
              labelId={itemTableHead}
              name={itemTableHead}
              label={itemTableHead}
              onBlur={handleBlur}
              value={
                dataItem[itemTableHead]
                  ? 'yes'
                  : dataItem[itemTableHead] !== ''
                  ? 'no'
                  : ''
              }
              onChange={(e) =>
                setFieldValue(
                  `${fieldName}.${index}.${itemTableHead}`,
                  e.target.value === 'yes' ? true : false
                )
              }
            >
              <MenuItem value="yes">Yes</MenuItem>
              <MenuItem value="no">No</MenuItem>
            </Select>
          )}
          {/* {touched[fieldName] && errors[fieldName] && (
            <FormHelperText>{errors[fieldName]}</FormHelperText>
          )} */}
        </FormControl>
      </TableCell>
    </>
  );
};

export default AccordianSelect;
