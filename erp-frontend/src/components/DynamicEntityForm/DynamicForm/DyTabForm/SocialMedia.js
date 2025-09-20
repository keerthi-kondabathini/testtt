import { Grid } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import GetFieldBasedOnSchema from 'src/components/GetFieldBasedOnSchema';
import { getFieldType } from 'src/services/commonService';
const getMdSize = (fieldname, schema, size) => {
  const { isStringHasMaxNull, isObject, isArrayWithMultipleProperties } =
    getFieldType(fieldname, schema);
  if (isArrayWithMultipleProperties || isObject || isStringHasMaxNull)
    return 12;
  return size;
};

const SocialMedia = ({ config }) => {
  const { values, handleChange } = useFormikContext();
  const { dependentKey, depKeySchema } = config || {};
  const socialMediaSchema = depKeySchema?.['socialMedia']?.schema || {};
  let socialMediaKeys = Object.keys(socialMediaSchema) || [];

  return (
    <>
      <Grid container spacing={2}>
        {socialMediaKeys?.length > 0 &&
          socialMediaKeys.map((field, index) => (
            <Grid
              item
              xs={12}
              md={getMdSize(field, depKeySchema, 4)}
              sm={getMdSize(field, depKeySchema, 6)}
              key={`${field}_${index}`}
            >
              <GetFieldBasedOnSchema
                name={`${dependentKey}.socialMedia.${field}`}
                fieldName={field}
                schema={socialMediaSchema}
                value={values?.[dependentKey]?.socialMedia?.[field] || ''}
                // error={errors?.[dependentKey]?.socialMedia?.[field]}
                // touched={touched?.[dependentKey]?.socialMedia?.[field]}
              />
            </Grid>
          ))}
        <Grid item xs={12} sm={6} md={4}>
          <CustomTextField
            label={'Website'}
            size="small"
            name={`${dependentKey}.website`}
            value={values?.[dependentKey]?.website || ''}
            onChange={handleChange}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SocialMedia;
