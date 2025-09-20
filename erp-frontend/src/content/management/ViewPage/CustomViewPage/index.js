import React, { useRef } from 'react';
import { Container, Box, Paper } from '@mui/material';
import PurchaseOrderView from './PurchaseOrderView';
import PurchaseReqView from './PurchaseReqView';
import MaterialReqView from './MaterialReqView';
import ReqForQuoView from './ReqForQuoView';
import GRNview from './GRNview';
import ViewAction from '../ViewAction';

// Function to render the appropriate view based on the entity type
const renderViewContent = (entity, data) => {
  switch (entity) {
    case 'purchase_request':
      return <PurchaseReqView data={data} entity={entity} />;
    case 'material_request':
      return <MaterialReqView data={data} entity={entity} />;
    case 'request_for_quotation':
      return <ReqForQuoView data={data} entity={entity} />;
    case 'grn':
      return <GRNview data={data} entity={entity} />;
    case 'purchase':
      return <PurchaseOrderView data={data} entity={entity} />;
    // Add more cases as needed
    default:
      return <p>Content not available for this entity.</p>;
  }
};

const CustomViewPage = ({ data, entity, isDrawer }) => {
  const componentRef = useRef(null);

  return (
    <Container maxWidth="md">
      <ViewAction componentRef={componentRef} isDrawer={isDrawer} />
      <Paper variant="outlined" sx={{ mt: 0.5 }}>
        <Box p={5} ref={componentRef}>
          {renderViewContent(entity, data)}
        </Box>
      </Paper>
    </Container>
  );
};

export default CustomViewPage;
