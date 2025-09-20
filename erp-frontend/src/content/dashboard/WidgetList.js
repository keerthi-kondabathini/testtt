import React from 'react';
import { Grid } from '@mui/material';
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable';
import DraggableItem from './DraggableItem';

const WidgetList = ({ widgets }) => {
  return (
    <SortableContext items={widgets} strategy={rectSortingStrategy}>
      {widgets.map((widget) => (
        <Grid item key={widget.id} xs={widget.sizes.xs} md={widget.sizes.md}>
          <DraggableItem id={widget.id}>{widget.component}</DraggableItem>
        </Grid>
      ))}
    </SortableContext>
  );
};

export default WidgetList;
