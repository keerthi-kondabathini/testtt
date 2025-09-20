import React from 'react';
import GetFieldBasedOnSchema from '..';
import { Grid } from '@mui/material';

const NestedGridForm = ({
  itemTableHeads,
  fieldName,
  schema,
  entitySetting,
  value,
  touched,
  error
}) => {
  return (
    <>
      <Grid container spacing={2} p={1}>
        {itemTableHeads.map((itemTableHead) => (
          <Grid item xs={12} sm={6} md={3} key={itemTableHead}>
            <GetFieldBasedOnSchema
              name={`${fieldName}.${itemTableHead}`}
              fieldName={fieldName}
              entitySetting={entitySetting}
              itemTableHead={itemTableHead}
              schema={schema}
              value={value[itemTableHead]}
              touched={touched?.[itemTableHead]}
              error={error?.[itemTableHead]}
            />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default NestedGridForm;
