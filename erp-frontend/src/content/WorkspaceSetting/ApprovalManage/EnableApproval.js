import {
  Avatar,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import {
  selectWorkspaceSetting,
  updateWorkspaceSettingAsync
} from 'src/slices/workspaceSetting';

const EnableApproval = ({ handleApprovalPage }) => {
  const dispatch = useDispatch();
  const { currentWorkspaceSetting, status } = useSelector(
    selectWorkspaceSetting
  );
  const handleEnable = () => {
    const payload = {
      endPoint: 'workspace_setting',
      id: currentWorkspaceSetting?.id,
      data: {
        value: true
      }
    };
    dispatch(updateWorkspaceSettingAsync(payload));
  };
  useEffect(() => {
    if (currentWorkspaceSetting?.value) {
      handleApprovalPage('document');
    }
  }, [currentWorkspaceSetting]);
  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2} alignItems={'center'}>
          <Avatar
            src="/static/EnableApproval.svg"
            variant="square"
            sx={{ width: 440, height: 330 }}
          />
          <Typography
            variant="body1"
            maxWidth={600}
            width={'100%'}
            textAlign={'center'}
          >
            Effortlessly manage document approvals across your ERP, boosting{' '}
            <b>collaboration</b> and <b>efficiency</b> by configuring{' '}
            <b>custom workflows!</b>
          </Typography>

          <Stack spacing={1} alignItems={'center'}>
            <Typography variant="body2">
              All Features are just a click away, Do you want to enable
              Approvals ?
            </Typography>
            <Button
              disabled={status?.updateData}
              startIcon={
                status?.updateData && <CircularProgress size={'1rem'} />
              }
              variant="contained"
              onClick={handleEnable}
            >
              Enable
            </Button>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default EnableApproval;
