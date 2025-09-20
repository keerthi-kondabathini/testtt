import { CloseRounded } from '@mui/icons-material';
import { Box, Dialog, IconButton, Slide, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import New from './new';

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const renderComponent = (component) => {
  switch (component.name) {
    case 'Row':
      return (
        <Box
          key={component?.attributes?.id}
          sx={{ display: 'flex', flexDirection: 'row', mb: 2 }}
        >
          {component?.components?.map(renderComponent)}
        </Box>
      );
    case 'Cell':
      return (
        <Box
          key={Math.random()}
          sx={{ flex: 1, p: 1, border: '1px solid #f3f5f4' }}
        >
          {component?.components?.map((c, index) => renderComponent(c))}
        </Box>
      );
    default:
      if (component.tagName === 'p') {
        return (
          <Typography key={Math.random()} variant="body1">
            {component?.components?.map((c, index) => renderComponent(c))}
          </Typography>
        );
      }
      if (component.tagName === 'h1') {
        return (
          <Typography
            key={Math.random()}
            variant="h1"
            sx={{ textAlign: 'center' }}
          >
            {component?.components?.map((c, index) => renderComponent(c))}
          </Typography>
        );
      }
      if (component.tagName === 'span') {
        return (
          <span key={Math.random()}>{component?.components[0]?.content}</span>
        );
      }
      return null;
  }
};

const PreviewDialog = ({ open, handleClose, jsonData }) => {
  console.log(jsonData);

  return (
    <>
      <Dialog
        fullScreen
        open={open}
        onClose={handleClose}
        TransitionComponent={Transition}
      >
        <IconButton
          edge="start"
          color="inherit"
          onClick={handleClose}
          aria-label="close"
        >
          <CloseRounded />
        </IconButton>
        <Box sx={{ p: 4 }}>
          <New />
          {jsonData?.pages?.[0]?.frames?.[0]?.component?.components?.map(
            (item, index) => renderComponent(item)
          )}
        </Box>
      </Dialog>
    </>
  );
};

export default PreviewDialog;
