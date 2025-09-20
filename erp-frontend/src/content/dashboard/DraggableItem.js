import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { alpha, Box, useTheme } from '@mui/material';

const DraggableItem = ({ id, children }) => {
  const theme = useTheme();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id });
  // Extract event handlers from listeners
  const { onMouseDown, onTouchStart } = listeners;

  // const handleMouseDown = (event) => {
  //   // Selectors to prevent drag on buttons, links, inputs, and images
  //   const preventDragSelectors = ['button', 'a', 'input', '[data-no-drag]'];

  //   // Check if the event target matches any of the selectors
  //   const shouldPreventDrag = preventDragSelectors.some((selector) =>
  //     event.target.closest(selector)
  //   );

  //   if (shouldPreventDrag) {
  //     event.stopPropagation();
  //     return;
  //   }
  //   onMouseDown(event); // Call the original onMouseDown handler
  // };

  // const handleTouchStart = (event) => {
  //   // Selectors to prevent drag on buttons, links, inputs, and images
  //   const preventDragSelectors = ['button', 'a', 'input', '[data-no-drag]'];

  //   // Check if the event target matches any of the selectors
  //   const shouldPreventDrag = preventDragSelectors.some((selector) =>
  //     event.target.closest(selector)
  //   );

  //   if (shouldPreventDrag) {
  //     event.stopPropagation();
  //     return;
  //   }
  //   onTouchStart(event); // Call the original onTouchStart handler
  // };

  const handleMouseDown = (event) => {
    // Check if the event target is the drag handle
    if (!event.target.closest('[data-drag-handle]')) {
      event.stopPropagation();
      return;
    }
    onMouseDown(event); // Call the original onMouseDown handler
  };

  const handleTouchStart = (event) => {
    // Check if the event target is the drag handle
    if (!event.target.closest('[data-drag-handle]')) {
      event.stopPropagation();
      return;
    }
    onTouchStart(event); // Call the original onTouchStart handler
  };

  const sx = {
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0)`
      : undefined,
    transition,
    borderRadius: '5px',
    // opacity: isDragging ? 0.8 : 1,
    position: 'relative',
    zIndex: isDragging ? 999 : 'auto',
    backgroundColor: isDragging
      ? alpha(theme.palette.common.black, 0.3) // Adjust alpha value (0.3) for lighter black with 30% opacity
      : 'transparent' // Default to transparent when not dragging
  };

  return (
    <Box
      component="div"
      ref={setNodeRef}
      {...attributes}
      // {...listeners}
      onMouseDown={handleMouseDown} // Add this handler to conditionally prevent dragging
      onTouchStart={handleTouchStart} // Add this handler for touch events
      sx={sx}
    >
      <span style={{ visibility: isDragging ? 'hidden' : 'visible' }}>
        {children}
      </span>
    </Box>
  );
};

export default DraggableItem;
