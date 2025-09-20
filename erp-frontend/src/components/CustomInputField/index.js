/* eslint-disable react/prop-types */
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material';
import { useEffect, useState } from 'react';
import { requestApi } from 'src/mocks/request';

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const getFieldWithObjectID = (schema, key) => {
  if (schema[key]?.instance === 'ObjectID') {
    return schema[key].options.ref;
  }
  if (
    schema[key]?.instance === 'Array' &&
    Array.isArray(schema[key]?.options?.type) &&
    schema[key]?.options?.type[0]?.ref
  ) {
    return schema[key]?.options?.type[0]?.ref;
  }
};

const CustomInputField = ({
  schema,
  fieldType,
  dependencyField,
  label,
  value,
  onChange,
  ...rest
}) => {
  const [options, setOptions] = useState([]);

  useEffect(() => {
    async function getAllFieldNAmeToShow() {
      const endPoint = getFieldWithObjectID(schema, dependencyField?.path);
      try {
        const response = await requestApi.getData({
          endPoint
        });
        const schema = response?.data.data;
        setOptions(schema);
      } catch (error) {
        console.log(error);
      }
    }

    if (fieldType === 'ObjectID' || fieldType === 'Array') {
      getAllFieldNAmeToShow();
    }
  }, [dependencyField?.path, schema, fieldType]);

  const renderSelectField = () => {
    switch (fieldType) {
      case 'Boolean':
        return (
          <Select {...rest} value={value} onChange={onChange}>
            <MenuItem value={true}>Yes</MenuItem>
            <MenuItem value={false}>No</MenuItem>
          </Select>
        );
      case 'Number':
      case 'String':
        return (
          <TextField
            fullWidth
            type={fieldType}
            value={value}
            onChange={onChange}
            variant="outlined"
            label={label}
            {...rest}
          />
        );
      default:
        return (
          <Select
            label={label}
            value={value}
            onChange={onChange}
            MenuProps={MenuProps}
            displayEmpty={true}
            {...rest}
          >
            {options?.map((item) => (
              <MenuItem key={item?.id} value={item?.id}>
                {item?.name}
              </MenuItem>
            ))}
          </Select>
        );
    }
  };

  return (
    <FormControl sx={{ width: 200 }} fullWidth variant="outlined">
      <InputLabel>{label}</InputLabel>
      {renderSelectField()}
    </FormControl>
  );
};

export default CustomInputField;
