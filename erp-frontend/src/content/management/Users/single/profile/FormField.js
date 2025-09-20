/* eslint-disable react/prop-types */
import { Grid } from '@mui/material';
import DynamicFormField from 'src/components/DynamicFormField';

const mapInstanceToInputType = (instance, fieldSchema) => {
  const isEnum = instance === 'String' && fieldSchema?.enumValues?.length > 0;
  // const isArray = fieldSchema?.instance === 'Array';
  // const isArrayWithObjectID =
  //   isArray && fieldSchema?.$embeddedSchemaType?.instance === 'ObjectID';
  // const isArrayWithMultipleProperties =
  //   !isArrayWithObjectID &&
  //   fieldSchema?.$embeddedSchemaType?.schema &&
  //   Object.keys(fieldSchema?.$embeddedSchemaType?.schema?.paths)?.length > 0;

  const typeMapping = {
    Boolean: 'boolean',
    Number: 'number',
    String: isEnum ? 'select' : 'text',
    Date: 'date',
    ObjectID: 'ObjectID'
    // Array: isArrayWithObjectID || isArrayWithMultipleProperties
  };

  return typeMapping[instance] || 'text';
};

const getFieldType = (name, fieldSchema) => {
  let instance, disabled;

  if (fieldSchema?.instance === 'Array') {
    instance =
      fieldSchema?.$embeddedSchemaType?.schema?.paths?.[name]?.instance;
    disabled =
      fieldSchema?.$embeddedSchemaType?.schema?.paths?.[name]?.options
        ?.disabled;
  } else {
    instance = fieldSchema?.instance;
    disabled = fieldSchema?.options?.disabled;
  }

  return {
    inputType: mapInstanceToInputType(instance, fieldSchema),
    disabled
  };
};

const FormField = ({ value, name, onChange, fieldSchema }) => {
  const { inputType, disabled } = getFieldType(name, fieldSchema);

  const formattedDate =
    inputType === 'date' && value
      ? (() => {
          const dateObject = new Date(value);
          const year = dateObject.getFullYear();
          const month = String(dateObject.getMonth() + 1).padStart(2, '0');
          const day = String(dateObject.getDate()).padStart(2, '0');
          return `${year}-${month}-${day}`; // Format to "YYYY-MM-DD"
        })()
      : '';

  const options =
    inputType === 'boolean'
      ? [
          { value: true, label: 'Yes' },
          { value: false, label: 'No' }
        ]
      : inputType === 'select'
      ? fieldSchema?.enumValues?.map((enumValue) => ({
          value: enumValue,
          label: enumValue
        })) || []
      : [];

  return (
    <>
      <Grid item xs={12} sm={6}>
        <DynamicFormField
          defaultValue={null}
          value={inputType === 'date' ? formattedDate : value}
          label={name}
          name={name}
          onChange={onChange}
          select={inputType === 'boolean' || inputType === 'select'}
          type={inputType === 'boolean' ? 'select' : inputType}
          endPoint={inputType === 'ObjectID' ? fieldSchema?.options?.ref : ''}
          options={options}
          disabled={disabled}
          fullWidth={true}
          sx={{ minWidth: '260px' }}
        />
      </Grid>
    </>
  );
};

export default FormField;
