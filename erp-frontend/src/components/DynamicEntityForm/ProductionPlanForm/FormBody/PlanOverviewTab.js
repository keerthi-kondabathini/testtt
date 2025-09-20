import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  InputAdornment,
  TextField,
  Typography
} from '@mui/material';
import { useFormikContext } from 'formik';
import { useSelector } from 'react-redux';

import CustomDateField from 'src/components/CustomFields/CustomDateField';
import CustomSelectField from 'src/components/CustomFields/CustomSelectField';
import DTAutocomplete from 'src/components/GetFieldBasedOnSchema/DTAutocomplete';
import { getFieldType } from 'src/services/commonService';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';

const PlanOverviewTab = () => {
  const { schema, entitySetting } = useSelector(selectDynamicPageConfig);
  const { values, errors, touched, setFieldValue, handleSubmit } =
    useFormikContext();

  let fieldType = getFieldType('based_on', schema);
  const { enumValues } = fieldType;

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Card variant="outlined">
          <CardHeader
            title="Plan Overview"
            action={
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="small"
                onClick={handleSubmit}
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
                  type="number"
                  value={values['quantity'] || ''}
                  onChange={(e) =>
                    setFieldValue('quantity', e.target.value || '')
                  }
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Typography variant="h6" color="text.secondary">
                          {values['uom']?.name || 'uom'}
                        </Typography>
                      </InputAdornment>
                    )
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomSelectField
                  name="based_on"
                  label="Based On"
                  size="small"
                  value={values['based_on']}
                  options={enumValues}
                  onChange={(e) =>
                    setFieldValue('based_on', e.target.value || '')
                  }
                />
              </Grid>
              <Grid item xs={12} md={6}>
                {values?.based_on && (
                  <DTAutocomplete
                    name={values?.based_on || ''}
                    label={values?.based_on || ''}
                    size="small"
                    fieldName={values?.based_on || ''}
                    value={values[values?.based_on] || ''}
                    schema={schema}
                    onChange={(value) =>
                      setFieldValue(values?.based_on, value || '')
                    }
                    entitySetting={entitySetting}
                  />
                )}
              </Grid>
              <Grid item xs={12} md={6}>
                <DTAutocomplete
                  name="source_warehouse"
                  label="Raw Material Warehouse"
                  size="small"
                  fieldName={'source_warehouse'}
                  value={values['source_warehouse'] || ''}
                  schema={schema}
                  onChange={(value) =>
                    setFieldValue('source_warehouse', value || '')
                  }
                  entitySetting={entitySetting}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <DTAutocomplete
                  name="target_warehouse"
                  label="Finished Goods Warehouse"
                  size="small"
                  fieldName={'target_warehouse'}
                  value={values['target_warehouse'] || ''}
                  schema={schema}
                  onChange={(value) =>
                    setFieldValue('target_warehouse', value || '')
                  }
                  entitySetting={entitySetting}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <CustomDateField
                  name="end_date"
                  label="Deadline"
                  size="small"
                  value={values['end_date']}
                  onChange={(date) => setFieldValue('end_date', date || '')}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
};

export default PlanOverviewTab;
