import { Grid } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import CustomSelectField from 'src/components/CustomFields/CustomSelectField';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import { getFieldType } from 'src/services/commonService';
const getEndPoint = (schema, key) => {
  let keyName = key;
  if (key.includes('.')) {
    keyName = key.split('.')[0];
  }
  const { isArrayWithMultipleProperties, arrayWithMulProSchema } = getFieldType(
    keyName,
    schema
  );

  if (isArrayWithMultipleProperties) {
    keyName = key.split('.')[1];

    return (
      arrayWithMulProSchema?.[keyName]?.options?.ref ||
      arrayWithMulProSchema?.[keyName]?.$embeddedSchemaType?.options?.ref
    );
  }

  return (
    schema?.[keyName]?.options?.ref ||
    schema?.[keyName]?.$embeddedSchemaType?.options?.ref ||
    null
  );
};

const AllFieldToShow = ({ schema, populateFieldName, dataItem, index }) => {
  const { setFieldValue, handleBlur, touched, errors } = useFormikContext();
  const { schema: refSchema } = useEntityPageConfig(
    getEndPoint(schema, populateFieldName)
  );
  const allFieldShow = Object.keys(refSchema || {});
  if (!allFieldShow.length) return null;
  return (
    <>
      <Grid item xs={12} md={4}>
        <CustomSelectField
          value={dataItem.primary_text}
          name={`data[${index}].primary_text`}
          label="Primary Text"
          onBlur={handleBlur}
          onChange={(e) =>
            setFieldValue(`data[${index}].primary_text`, e.target.value)
          }
          options={allFieldShow}
          touched={touched?.data?.[index]?.primary_text}
          error={errors?.data?.[index]?.primary_text}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <CustomSelectField
          value={dataItem.secondary_text}
          name={`data[${index}].secondary_text`}
          label="Secondary Text"
          onBlur={handleBlur}
          onChange={(e) =>
            setFieldValue(`data[${index}].secondary_text`, e.target.value)
          }
          options={allFieldShow}
          touched={touched?.data?.[index]?.secondary_text}
          error={errors?.data?.[index]?.secondary_text}
        />
      </Grid>
    </>
  );
};

export default AllFieldToShow;
