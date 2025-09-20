/* eslint-disable react/prop-types */
import { MenuItem, TextField } from '@mui/material';
import { AutocompleteField } from '../AutoCompleteField';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP
    }
  }
};

const DynamicFormField = ({
  value,
  label,
  name,
  onChange,
  select,
  onBlur,
  type,
  endPoint,
  options = [],
  disabled = false,
  fullWidth = false,
  ...props
}) => {
  const inputLabelProps = type === 'date' ? { shrink: true } : {};
  return (
    <>
      {type === 'ObjectID' ? (
        <>
          <AutocompleteField
            fieldName={name}
            label={label}
            value={value}
            onChange={(fieldName, newValue) => onChange(fieldName, newValue)}
            endPoint={endPoint}
            disabled={disabled}
          />
        </>
      ) : (
        <TextField
          fullWidth={fullWidth}
          select={select}
          value={value !== undefined ? value : ''}
          label={label}
          name={name}
          onBlur={onBlur}
          onChange={(e) =>
            onChange(
              name,
              type === 'number' ? Number(e.target.value) : e.target.value
            )
          }
          disabled={disabled}
          type={type}
          MenuProps={MenuProps}
          {...props}
          InputLabelProps={inputLabelProps}
        >
          {options?.map((option, index) => (
            <MenuItem value={option?.value} key={`${name}_${index}`}>
              {option?.label}
            </MenuItem>
          ))}
        </TextField>
      )}
    </>
  );
};

export default DynamicFormField;
