import React from 'react';
import { Grid } from '@mui/material';
import { useFormikContext } from 'formik';
import { OPERATOR_MAPS } from 'src/constant/constant';
import FieldByTypeOp from 'src/components/FieldByTypeOp';
import CustomSelectField from 'src/components/CustomFields/CustomSelectField';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
const getOperators = (column, schema) => {
  const columnType = schema[column]?.instance;
  return OPERATOR_MAPS[columnType] || [];
};

const ConditionFields = ({
  conditionPath,
  conditionIndex,
  condition,
  conditionArr,
  entity
}) => {
  const { handleChange } = useFormikContext();
  const { schema } = useEntityPageConfig(entity);
  const { setFieldValue } = useFormikContext();
  const fieldNames = schema ? Object.keys(schema) : [];
  const handleFieldNameChange = (event, conditionIndex) => {
    const value = event.target.value;
    const payload = {
      ...conditionArr[conditionIndex],
      field_name: value,
      field_operator: '',
      field_value: '',
      field_join: ''
    };
    setFieldValue(`${conditionPath}.${conditionIndex}`, payload);
  };
  const handleOperatorChange = (event, conditionIndex) => {
    const value = event.target.value;
    const payload = {
      ...conditionArr[conditionIndex],
      field_operator: value,
      field_value: '',
      field_join: ''
    };
    setFieldValue(`${conditionPath}.${conditionIndex}`, payload);
  };
  if (!schema) return null;
  return (
    <>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <CustomSelectField
          name={`${conditionPath}.${conditionIndex}.field_name`}
          size="small"
          label="Field Name"
          value={condition?.field_name}
          options={fieldNames}
          onChange={(e) => handleFieldNameChange(e, conditionIndex)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <CustomSelectField
          name={`${conditionPath}.${conditionIndex}.field_operator`}
          size="small"
          label="Field Operator"
          value={condition?.field_operator}
          disabled={!condition?.field_name}
          options={getOperators(condition?.field_name, schema)}
          onChange={(event) => handleOperatorChange(event, conditionIndex)}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={4} lg={3}>
        <FieldByTypeOp
          name={`${conditionPath}.${conditionIndex}.field_value`}
          size="small"
          label={'Field Value'}
          value={condition?.field_value}
          operator={condition?.field_operator}
          fieldName={condition?.field_name}
          schema={schema}
        />
      </Grid>
      <Grid item xs={10} sm={5} md={3} lg={2}>
        <CustomSelectField
          name={`${conditionPath}.${conditionIndex}.field_join`}
          size="small"
          label="Field Join"
          value={condition?.field_join || ''}
          options={['AND', 'OR']}
          onChange={handleChange}
        />
      </Grid>
    </>
  );
};

export default ConditionFields;
