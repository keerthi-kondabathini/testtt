import React, { useState } from 'react';
import { Button, Drawer } from '@mui/material';
import DesignFormat from '../DesignFormat';
import DrawerBody from './DrawerBody';

const ObjectIdCell = ({
  fieldName,
  row,
  schema,
  designSetting,
  displayValue
}) => {
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const toggleDrawer = () => setDrawerOpen(!isDrawerOpen);
  const entity =
    schema?.[fieldName]?.options?.ref ||
    schema?.[fieldName]?.$embeddedSchemaType?.options?.ref;
  return (
    <>
      {designSetting ? (
        <DesignFormat
          toggleDrawer={toggleDrawer}
          designSetting={designSetting}
          value={displayValue}
          row={row}
          schema={schema}
          fieldName={fieldName}
        />
      ) : (
        <Button size="small" sx={{ padding: 0.5 }} onClick={toggleDrawer}>
          {displayValue}
        </Button>
      )}
      <Drawer
        anchor="right"
        PaperProps={{
          sx: {
            width: { lg: '40%', md: '60%', sm: '70%', xs: '100%' }
          }
        }}
        open={isDrawerOpen}
        onClose={toggleDrawer}
      >
        <DrawerBody
          itemId={row?.[fieldName]?.id}
          entity={entity}
          toggleDrawer={toggleDrawer}
        />
      </Drawer>
    </>
  );
};

export default ObjectIdCell;
