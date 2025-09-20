import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { requestApi } from 'src/mocks/request';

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

const ObjectTypeField = ({
  fieldValue,
  fieldName,
  schema,
  populateFieldName,
  errors,
  touched,
  setFieldValue,
  handleBlur,
  dataItem,
  index
}) => {
  const [allFieldShow, setAllfieldShow] = useState([]);

  useEffect(() => {
    async function getAllFieldNAmeToShow() {
      const endPoint = getFieldWithObjectID(schema, populateFieldName);

      try {
        const response = await requestApi.getData({
          endPoint
        });
        const schema = response?.data.data;

        setAllfieldShow(schema);
      } catch (error) {
        console.log(error);
      }
    }
    getAllFieldNAmeToShow();
  }, [populateFieldName]);

  return (
    <>
      <FormControl fullWidth>
        <InputLabel id={dataItem.fieldValue}>{fieldName}</InputLabel>
        <Select
          labelId={dataItem.fieldValue}
          value={dataItem.fieldValue}
          name={dataItem.fieldValue}
          label={fieldName}
          onBlur={handleBlur}
          displayEmpty={true}
          onChange={(e) =>
            setFieldValue(
              `data[${index}].payload.${fieldValue}`,
              e.target.value
            )
          }
          MenuProps={MenuProps}
        >
          {allFieldShow?.length > 0 &&
            allFieldShow.map((fieldNameShow) => (
              <MenuItem key={fieldNameShow.id} value={fieldNameShow.id}>
                {fieldNameShow.name
                  ? fieldNameShow.name
                  : fieldNameShow.username
                  ? fieldNameShow.username
                  : 'User'}
              </MenuItem>
            ))}
        </Select>
        <FormHelperText>
          {touched.data &&
            touched.data[index]?.field_show &&
            errors.data &&
            errors.data[index]?.field_show}
        </FormHelperText>
      </FormControl>
    </>
  );
};

export default ObjectTypeField;
