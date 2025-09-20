import React from 'react';
import Drawer from '@mui/material/Drawer';
import {
  Box,
  Typography,
  Divider,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import { useSelector } from 'react-redux';
import { selectWidget } from 'src/slices/widgetSlice';
import { CSS } from '@dnd-kit/utilities';
import { useDraggable } from '@dnd-kit/core';
const DraggableItem = ({ id, children }) => {
  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({ id });

  const style = {
    transform: transform ? CSS.Translate.toString(transform) : undefined,
    opacity: isDragging ? 0.5 : 1,
    cursor: 'grab',
    zIndex: isDragging ? 1000 : 'auto' // Ensure the dragging item is above other elements
    // position: isDragging ? 'fixed' : 'relative' // Ensure the item is fixed while dragging
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      {children}
    </div>
  );
};

const AddWidgetDrawer = ({ drawerOpen, toggleDrawer }) => {
  const { widgets } = useSelector(selectWidget);

  return (
    <Drawer
      transitionDuration={300}
      anchor="right"
      open={drawerOpen}
      onClose={toggleDrawer}
    >
      <Box
        sx={{
          width: '440px'
        }}
      >
        <Typography variant="h5" py={2} px={2} gutterBottom>
          Available Widgets
        </Typography>
        <Divider sx={{ marginBottom: '16px' }} />

        <Grid container spacing={2} px={2}>
          {widgets && widgets.length > 0 ? (
            widgets.map((widget) => (
              <Grid item key={widget.id} xs={12}>
                <DraggableItem id={widget.id}>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">
                        {widget.name || widget.content}
                      </Typography>
                    </CardContent>
                  </Card>
                </DraggableItem>
              </Grid>
            ))
          ) : (
            <Typography variant="body1" sx={{ marginTop: '16px' }}>
              No widgets available.
            </Typography>
          )}
        </Grid>
      </Box>
    </Drawer>
  );
};

export default AddWidgetDrawer;
