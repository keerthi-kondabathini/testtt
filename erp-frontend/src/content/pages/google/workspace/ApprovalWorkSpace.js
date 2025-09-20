import React, { useEffect, useState } from 'react';
import {
  Box,
  Menu,
  Tooltip,
  IconButton,
  Button,
  ListItemText,
  ListItem,
  List,
  Typography,
  styled,
  CircularProgress,
  alpha,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Card,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  CardMedia
} from '@mui/material';
import { makeStyles } from '@mui/styles';

const icons = {
  ApprovalWorkSpace: '/static/images/modules/ApprovalWorkSpace.svg',
  FirebaseAuth: '/static/images/logo/firebase.svg',
  JWT: '/static/images/logo/jwt.svg',
  Amplify: '/static/images/logo/amplify.svg'
};

const ApprovalWorkSpace = () => {
  return (
    <>
      <Box
        sx={{
          width: '100%',
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          gap: 2,
          p: 10
        }}
      >
        <Box
          sx={
            {
              // backgroundColor: '#D9D9D9',
              // width: 633,
              // height: 338,
            }
          }
        >
          <CardMedia
            component="img"
            height="338px"
            width="633px"
            contained
            image={icons.ApprovalWorkSpace}
            alt="green iguana"
            sx={{ borderRadius: 4, marginTop: 2, objectFit: 'contain' }}
          />
        </Box>
        <Typography
          variant="h3"
          component="h3"
          gutterBottom
          sx={{ paddingTop: 2 }}
        >
          You request has been submitted waiting for approval
        </Typography>
      </Box>
    </>
  );
};

export default ApprovalWorkSpace;
