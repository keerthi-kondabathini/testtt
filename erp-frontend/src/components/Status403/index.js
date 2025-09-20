import { Avatar, Button, Paper, Stack, Typography } from '@mui/material';
import React, { useEffect } from 'react';

const Status403 = () => {
  useEffect(() => {
    // Clean up forbiddenPath from localStorage when this component mounts
    localStorage.removeItem('forbiddenPath');
  }, []);
  return (
    <>
      <Paper
        sx={{
          height: '100%',
          p: 3
        }}
      >
        <Typography variant="h3" mb={8} color={'primary'}>
          Oops! Permission Denied
        </Typography>
        <Stack alignItems={'center'} spacing={1}>
          <Avatar
            src="/static/403-forbidden.svg"
            variant="square"
            sx={{ width: 400, height: 290 }}
          />
          <Typography
            variant="body1"
            maxWidth={500}
            width={'100%'}
            textAlign={'center'}
          >
            This page requires permission, but that's no problem! Just let your
            admin know, and they'll get you set up in no time.
          </Typography>
          <Button variant="contained">Request Access</Button>
        </Stack>
      </Paper>
    </>
  );
};

export default Status403;
