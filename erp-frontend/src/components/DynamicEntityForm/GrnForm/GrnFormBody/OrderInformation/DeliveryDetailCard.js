import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, Divider, Grid } from '@mui/material';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';
import { useFormikContext } from 'formik';
import GetFieldBasedOnSchema from 'src/components/GetFieldBasedOnSchema';
import { useSelector } from 'react-redux';
import { getFieldOptions } from 'src/utils/getFieldOptions';

const DeliveryDetailCard = () => {
  const { schema, entitySetting } = useSelector(selectDynamicPageConfig);
  const { values, errors, touched } = useFormikContext();
  const { itemSchema, itemTableHeads } = useMemo(() => {
    let itemSchema = schema?.['delivery_details'].schema;

    const itemTableHeads = Object.keys(itemSchema).filter((key) => {
      let options = getFieldOptions(key, itemSchema);
      return key !== '_id' && key !== 'id' && !options?.hidden;
    });

    return {
      itemSchema,
      itemTableHeads
    };
  }, [schema]);
  return (
    <>
      <Card variant="outlined">
        <CardHeader title="Delivery Details" />
        <Divider />
        <CardContent>
          <Grid container spacing={1}>
            {itemTableHeads.map((itemTableHead) => (
              <Grid item xs={12} md={6} key={itemTableHead}>
                <GetFieldBasedOnSchema
                  name={`delivery_details.${itemTableHead}`}
                  fieldName={itemTableHead}
                  entitySetting={entitySetting}
                  schema={itemSchema}
                  value={values?.delivery_details?.[itemTableHead]}
                  error={errors?.delivery_details?.[itemTableHead]}
                  touched={touched?.delivery_details?.[itemTableHead]}
                />
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default DeliveryDetailCard;
