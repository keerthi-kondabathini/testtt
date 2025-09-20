import {
  Box,
  Button,
  CircularProgress,
  Grid,
  Skeleton,
  Stack
} from '@mui/material';
import { FieldArray, useFormikContext } from 'formik';
import AddIcon from '@mui/icons-material/Add';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import DTAutocomplete from 'src/components/GetFieldBasedOnSchema/DTAutocomplete';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { requestApi } from 'src/mocks/request';
import { useState } from 'react';
const StockAdjustmentItems = ({ products, warehouseId }) => {
  const { schema, entitySetting } = useEntityPageConfig('audit_record');
  const [deleteProIdx, setDeleteProIdx] = useState(null);
  const { setFieldValue, values } = useFormikContext();
  const handleProductChange = (value, field, proIdx) => {
    setFieldValue(`products[${proIdx}].${field}`, value);
    if (values.products[proIdx].id) {
      setFieldValue(`products[${proIdx}].isUpdate`, true);
    }
  };

  const handleRemove = async (remove, proIdx) => {
    setDeleteProIdx(proIdx);
    if (values.products[proIdx].id) {
      let payload = {
        endPoint: 'audit_record',
        id: values.products[proIdx].id
      };
      await requestApi.deleteData(payload);
    }
    remove(proIdx);
    setDeleteProIdx(null);
  };

  if (!schema) return <Skeleton variant="rounded" height={'10vh'} />;
  return (
    <Stack spacing={1}>
      <FieldArray name="products">
        {({ push, remove }) => (
          <>
            {products.map((product, proIdx) => (
              <Grid
                key={`product_${proIdx}`}
                container
                spacing={1}
                border={1}
                p={1}
                borderColor="divider"
                borderRadius={1}
              >
                <Grid item xs={12} sm={6} md={3}>
                  <DTAutocomplete
                    label="Product"
                    size="small"
                    fieldName="product"
                    value={product?.product || ''}
                    schema={schema}
                    onChange={(value) =>
                      handleProductChange(value, 'product', proIdx)
                    }
                    entitySetting={entitySetting}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <DTAutocomplete
                    label="Location"
                    size="small"
                    fieldName="location"
                    value={product?.location || ''}
                    fieldQuery={warehouseId ? { warehouse: warehouseId } : {}}
                    schema={schema}
                    onChange={(value) =>
                      handleProductChange(value, 'location', proIdx)
                    }
                    entitySetting={entitySetting}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <CustomTextField
                    label={'Quantity'}
                    size="small"
                    name={`products[${proIdx}].actual_quantity`}
                    value={product?.actual_quantity || 0}
                    onChange={(e) =>
                      handleProductChange(
                        e.target.value,
                        'actual_quantity',
                        proIdx
                      )
                    }
                    inputProps={{ type: 'number' }}
                  />
                </Grid>
                <Grid item xs={12} display="flex" justifyContent="flex-end">
                  <Button
                    color="error"
                    size="small"
                    startIcon={
                      deleteProIdx === proIdx && (
                        <CircularProgress size={'1rem'} />
                      )
                    }
                    onClick={() => handleRemove(remove, proIdx)}
                  >
                    Remove Product
                  </Button>
                </Grid>
              </Grid>
            ))}
            <Button
              startIcon={<AddIcon fontSize="small" />}
              size="small"
              sx={{ alignSelf: 'flex-start' }}
              onClick={() =>
                push({
                  product: '',
                  actual_quantity: 0,
                  location: ''
                })
              }
            >
              {products.length ? 'Add More Products' : 'Add Products'}
            </Button>
          </>
        )}
      </FieldArray>
    </Stack>
  );
};

export default StockAdjustmentItems;
