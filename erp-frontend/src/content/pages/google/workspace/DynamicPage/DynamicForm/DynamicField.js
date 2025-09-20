import React from 'react';
import SelectFieldComponent from './Fields/SelectFieldComponent';
import TextFieldComponent from './Fields/TextFieldComponent';
import AutoCompleteFieldComponent from './Fields/AutoCompleteFieldComponent';
import AccordionForm from './Accordian';

const DynamicField = ({
  fieldName,
  schema,
  values,
  errors,
  handleBlur,
  touched,
  endPoint,
  setFieldValue,
  selectedRowData
}) => {
  const isBoolean = schema[fieldName]?.instance === 'Boolean';
  const isNumber = schema[fieldName]?.instance === 'Number';
  const isString = schema[fieldName]?.instance === 'String';
  const isDate = schema[fieldName]?.instance === 'Date';
  const isEnum = isString && schema[fieldName]?.enumValues.length > 0;
  const isObjectID = schema[fieldName]?.instance === 'ObjectID';
  const isArray = schema[fieldName]?.instance === 'Array';
  const isArrayWithObjectID =
    isArray && schema[fieldName]?.$embeddedSchemaType?.instance === 'ObjectID';
  const isArrayWithMultipleProperties =
    !isArrayWithObjectID &&
    schema[fieldName]?.$embeddedSchemaType?.schema &&
    Object.keys(schema[fieldName]?.$embeddedSchemaType?.schema?.paths)?.length >
      0;
  const enumValues = isEnum ? schema[fieldName]?.enumValues : [];

  return (
    <>
      {isBoolean && (
        <SelectFieldComponent
          enumValues={enumValues}
          fieldName={fieldName}
          setFieldValue={setFieldValue}
          values={values}
          errors={errors}
          handleBlur={handleBlur}
          touched={touched}
          endPoint={endPoint}
        />
      )}
      {((isString && !isEnum) || isNumber || isDate) && (
        <TextFieldComponent
          fieldName={fieldName}
          setFieldValue={setFieldValue}
          values={values}
          errors={errors}
          handleBlur={handleBlur}
          touched={touched}
          endPoint={endPoint}
          schema={schema}
        />
      )}
      {isEnum && (
        <SelectFieldComponent
          enumValues={enumValues}
          fieldName={fieldName}
          setFieldValue={setFieldValue}
          values={values}
          errors={errors}
          handleBlur={handleBlur}
          touched={touched}
          endPoint={endPoint}
        />
      )}
      {(isObjectID || isArrayWithObjectID) && (
        <AutoCompleteFieldComponent
          isArrayWithObjectID={isArrayWithObjectID}
          fieldName={fieldName}
          setFieldValue={setFieldValue}
          values={values}
          schema={schema}
          errors={errors}
          handleBlur={handleBlur}
          touched={touched}
          endPoint={endPoint}
        />
      )}
      {isArrayWithMultipleProperties && (
        <AccordionForm
          fieldName={fieldName}
          setFieldValue={setFieldValue}
          values={values}
          schema={schema}
          errors={errors}
          handleBlur={handleBlur}
          touched={touched}
          selectedRowData={selectedRowData}
        />
      )}
    </>
  );
};

export default DynamicField;
