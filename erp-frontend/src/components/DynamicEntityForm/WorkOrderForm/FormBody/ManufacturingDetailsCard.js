import {
  Grid,
  CardHeader,
  CardContent,
  Card,
  Divider,
  Button,
  Typography,
  TextField,
  InputAdornment
} from '@mui/material';
import { useFormikContext } from 'formik';
import GetFieldBasedOnSchema from 'src/components/GetFieldBasedOnSchema';
import { useSelector } from 'react-redux';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';
import DTAutocomplete from 'src/components/GetFieldBasedOnSchema/DTAutocomplete';

const ManufacturingDetailsCard = () => {
  const fieldNames = [
    'start_date',
    'due_date',
    'source_warehouse',
    'target_warehouse'
  ];
  const { schema, entitySetting } = useSelector(selectDynamicPageConfig);
  const { values, errors, touched, setFieldValue } = useFormikContext();

  return (
    <>
      <Card variant="outlined">
        <CardHeader
          title="Manufacturing Details"
          action={
            <Button
              type="submit"
              variant="contained"
              color="primary"
              size="small"
            >
              Save
            </Button>
          }
        />
        <Divider />
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <DTAutocomplete
                name="product"
                label="Product"
                size="small"
                disabled={true}
                fieldName={'product'}
                value={values['product'] || ''}
                schema={schema}
                onChange={(value) => setFieldValue('product', value || '')}
                entitySetting={entitySetting}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                name="quantity"
                label="Quantity"
                size="small"
                value={values['quantity'] || ''}
                onChange={(e) =>
                  setFieldValue('quantity', e.target.value || '')
                }
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <Typography variant="h6" color="text.secondary">
                        {values['uom']?.name}
                      </Typography>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>
            {fieldNames?.map((fieldName) => {
              return (
                <Grid item xs={12} md={6} key={fieldName}>
                  <GetFieldBasedOnSchema
                    name={fieldName}
                    fieldName={fieldName}
                    entitySetting={entitySetting}
                    schema={schema}
                    value={values[fieldName]}
                    error={errors[fieldName]}
                    touched={touched[fieldName]}
                  />
                </Grid>
              );
            })}
          </Grid>
        </CardContent>
      </Card>
    </>
  );
};

export default ManufacturingDetailsCard;
