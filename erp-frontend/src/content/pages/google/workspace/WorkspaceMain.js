import { Box, Button, CardMedia, Typography } from '@mui/material';
import React, { useState } from 'react';
import CreateWorkSpace from './CreateWorkSpace';
import ModulesWorkSpace from './ModulesWorkSpace';

const icons = {
  JoinWorkSpace: '/static/images/modules/JoinWorkSpace.svg',
  FirebaseAuth: '/static/images/logo/firebase.svg',
  JWT: '/static/images/logo/jwt.svg',
  Amplify: '/static/images/logo/amplify.svg'
};

const WorkspaceMain = () => {
  const [workSpaceShow, setWorkSpaceShow] = useState(false);
  const [showSelectModules, setShowSelectModules] = useState(false);

  return (
    <>
      {workSpaceShow ? (
        <Box sx={{ width: '100%' }}>
          {!showSelectModules && (
            <CreateWorkSpace
              workSpaceShow={workSpaceShow}
              setShowSelectModules={setShowSelectModules}
            />
          )}
          {showSelectModules && (
            <ModulesWorkSpace
              showSelectModules={showSelectModules}
              setShowSelectModules={setShowSelectModules}
            />
          )}
        </Box>
      ) : (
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
            <Box>
              <CardMedia
                component="img"
                height="338"
                width="633"
                contained
                image={icons.JoinWorkSpace}
                alt="green iguana"
                sx={{ marginTop: 2, objectFit: 'contain', borderRadius: 4 }}
              />
            </Box>
            <Typography
              variant="h3"
              component="h3"
              gutterBottom
              sx={{ paddingTop: 2 }}
            >
              You are currently not associated with any work space
            </Typography>

            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                gap: 2
              }}
            >
              <Button
                variant="contained"
                sx={{ width: 300 }}
                onClick={() => setWorkSpaceShow(true)}
              >
                Create a workspace
              </Button>
            </Box>
          </Box>
        </>
      )}
    </>
  );
};

export default WorkspaceMain;
