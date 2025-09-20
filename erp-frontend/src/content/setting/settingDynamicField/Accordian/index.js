import React, { useEffect } from 'react';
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
  position
}) => {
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
            <Typography sx={{ textTransform: 'capitalize', color: '#888' }}>
              {fieldName}
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <AccordianTable
              itemTableHeads={['name', 'value']}
              schema={schema}
              errors={errors}
              handleBlur={handleBlur}
              touched={touched}
              endPoint={endPoint}
              values={values}
              fieldName={fieldName}
              setFieldValue={setFieldValue}
              position={position}
            />
          </AccordionDetails>
        </Accordion>
      </Grid>
    </>
  );
};

export default AccordionForm;
