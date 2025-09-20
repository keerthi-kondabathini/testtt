import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

const EdgeLabelCard = ({ label }) => (
  <Card style={{ minWidth: 100, maxWidth: 200 }}>
    <CardContent>
      <Typography variant="body2" component="p">
        {label}
      </Typography>
    </CardContent>
  </Card>
);

export default EdgeLabelCard;
