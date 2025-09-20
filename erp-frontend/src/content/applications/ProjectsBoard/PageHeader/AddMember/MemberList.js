import { Box, Button, Stack, Typography } from '@mui/material';
import React from 'react';
import {
  selectProjectData,
  setSelectedProject,
  updateProjectAsync
} from 'src/slices/projectSlice';
import { useSelector, useDispatch } from 'react-redux';

const MemberList = ({ employee }) => {
  const dispatch = useDispatch();
  const { id: employeeId, name, username, email } = employee;

  const { selectedProject } = useSelector(selectProjectData);
  const { team = [], id: projectId } = selectedProject;

  const handleAddProjectMember = () => {
    const payload = {
      id: projectId,
      endPoint: 'project',
      data: { $push: { team: employeeId } },
      updateData: {
        ...selectedProject,
        team: [...team, employee]
      }
    };
    dispatch(updateProjectAsync(payload));
    dispatch(setSelectedProject(payload.updateData));
  };

  const handleRemoveProjectMember = () => {
    const payload = {
      id: projectId,
      endPoint: 'project',
      data: { $pull: { team: employeeId } },
      updateData: {
        ...selectedProject,
        team: team.filter((member) => member.id !== employeeId)
      }
    };
    dispatch(updateProjectAsync(payload));
    dispatch(setSelectedProject(payload.updateData));
  };

  return (
    <>
      <Stack
        direction={'row'}
        justifyContent={'space-between'}
        alignItems={'center'}
      >
        <Box>
          <Typography variant="h5">{name || username}</Typography>
          <Typography variant="subtitle2">{email}</Typography>
        </Box>

        {team.some((item) => item.id === employeeId) ? (
          <Button onClick={handleRemoveProjectMember} size={'small'}>
            Remove
          </Button>
        ) : (
          <Button onClick={handleAddProjectMember} size={'small'}>
            Add
          </Button>
        )}
      </Stack>
    </>
  );
};

export default MemberList;
