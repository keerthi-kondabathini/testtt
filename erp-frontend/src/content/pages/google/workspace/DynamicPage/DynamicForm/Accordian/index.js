import React, { useEffect, useRef } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Grid, TextField } from '@mui/material';
import AccordianTable from './AccordianTable';

const AccordionForm = ({
  fieldName,
  schema,
  endPoint,
  touched,
  handleBlur,
  errors,
  values,
  setFieldValue,
  selectedRowData
}) => {
  const getItemsSchema = schema[fieldName].$embeddedSchemaType.schema.paths;
  const itemTableHeads = Object.keys(getItemsSchema).filter(
    (key) => key !== '_id' && key !== 'id'
  );

  function updateItemsWithSelectedProducts(
    values,
    fieldName,
    selectedProducts
  ) {
    // Map selected product data and push into items array at the beginning

    const updatedItems = selectedProducts.map((selectedProduct) => ({
      product: selectedProduct,
      quantity: '',
      price: '',
      taxRate: '',
      subTotal: ''
    }));

    return updatedItems;
  }
  const itemsRef = useRef();

  useEffect(() => {
    if (values[fieldName]?.length === 0) {
      const newItem = itemTableHeads.reduce((accumulator, itemTableHead) => {
        accumulator[itemTableHead] = '';
        return accumulator;
      }, {});
      setFieldValue(fieldName, [newItem]);
    }
  }, [fieldName, setFieldValue, values]);

  useEffect(() => {
    if (fieldName === 'items' && selectedRowData?.length > 0) {
      const itemsData = updateItemsWithSelectedProducts(
        values,
        fieldName,
        selectedRowData
      );
      setFieldValue(fieldName, itemsData);
    }
  }, [selectedRowData, fieldName, setFieldValue]);

  return (
    <>
      <Grid item xs={12}>
        <Accordion
          sx={{ border: 1, borderColor: '#ccc' }}
          defaultExpanded={true}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography
              ref={itemsRef}
              sx={{ textTransform: 'capitalize', color: '#888' }}
            >
              {fieldName}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <AccordianTable
              itemTableHeads={itemTableHeads}
              schema={getItemsSchema}
              errors={errors}
              handleBlur={handleBlur}
              touched={touched}
              endPoint={endPoint}
              values={values}
              fieldName={fieldName}
              setFieldValue={setFieldValue}
              selectedRowData={selectedRowData}
            />
          </AccordionDetails>
        </Accordion>
      </Grid>
    </>
  );
};

export default AccordionForm;
