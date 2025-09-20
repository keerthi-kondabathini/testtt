import React from 'react';
import AccordianSelect from './accordianFields/accordianSelect';
import AccordianTextField from './accordianFields/accordianTextField';
import AccordianAutoComplete from './accordianFields/accordianAutoComplete';

const CheckAccordianFields = ({
  fieldName,
  schema,
  handleChange,
  setFieldValue,
  itemTableHead,
  dataItem,
  index,
  errors,
  handleBlur,
  touched,
  endPoint,
  selectedRowData
}) => {
  // console.log(schema, 'check');
  const isBoolean = schema[itemTableHead]?.instance === 'Boolean';
  const isNumber = schema[itemTableHead]?.instance === 'Number';
  const isString = schema[itemTableHead]?.instance === 'String';
  const isEnum = isString && schema[itemTableHead]?.enumValues.length > 0;
  const isObjectID = schema[itemTableHead]?.instance === 'ObjectID';
  // const isArray = schema[itemTableHead]?.instance === 'Array';
  // const isArrayWithObjectID =
  //   isArray &&
  //   schema[itemTableHead]?.$embeddedSchemaType?.instance === 'ObjectID';
  const enumValues = isEnum ? schema[itemTableHead]?.enumValues : [];
  return (
    <>
      {isBoolean && (
        <AccordianSelect
          enumValues={enumValues}
          fieldName={fieldName}
          itemTableHead={itemTableHead}
          errors={errors}
          dataItem={dataItem}
          handleBlur={handleBlur}
          touched={touched}
          index={index}
          schema={schema}
          setFieldValue={setFieldValue}
        />
      )}
      {((isString && !isEnum) || isNumber) && (
        <AccordianTextField
          fieldName={fieldName}
          itemTableHead={itemTableHead}
          errors={errors}
          dataItem={dataItem}
          handleBlur={handleBlur}
          touched={touched}
          index={index}
          schema={schema}
          setFieldValue={setFieldValue}
        />
      )}
      {isEnum && (
        <AccordianSelect
          enumValues={enumValues}
          fieldName={fieldName}
          itemTableHead={itemTableHead}
          errors={errors}
          dataItem={dataItem}
          handleBlur={handleBlur}
          touched={touched}
          index={index}
          schema={schema}
          setFieldValue={setFieldValue}
        />
      )}
      {isObjectID && (
        <AccordianAutoComplete
          // isArrayWithObjectID={isArrayWithObjectID}
          fieldName={fieldName}
          itemTableHead={itemTableHead}
          errors={errors}
          dataItem={dataItem}
          handleBlur={handleBlur}
          touched={touched}
          index={index}
          schema={schema}
          setFieldValue={setFieldValue}
        />
      )}
    </>
  );
};

export default CheckAccordianFields;
