import React, { useEffect, useState } from 'react';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { CircularProgress, Grid } from '@mui/material';
import PageHeader from './PageHeader';
import EnableApproval from './EnableApproval';
import ApprovalDocument from './ApprovalDocument';
import ApprovalTable from './ApprovalTable';
import { useDispatch } from 'react-redux';
import {
  getWorkspaceSettingAsync,
  selectWorkspaceSetting
} from 'src/slices/workspaceSetting';
import { useSelector } from 'react-redux';

const ApprovalManage = () => {
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(null);
  const { currentWorkspaceSetting, status } = useSelector(
    selectWorkspaceSetting
  );
  const handleApprovalPage = (pageName) => {
    setCurrentPage(pageName);
  };

  useEffect(() => {
    const payload = {
      endPoint: 'workspace_setting',
      isFetchByID: true,
      query: {
        variable: 'APPROVAL_ENABLED'
      }
    };
    dispatch(getWorkspaceSettingAsync(payload));
  }, [dispatch]);

  useEffect(() => {
    if (currentWorkspaceSetting && !currentPage) {
      setCurrentPage(currentWorkspaceSetting?.value ? 'table' : 'enable');
    }
  }, [currentWorkspaceSetting]);

  const pages = {
    enable: <EnableApproval handleApprovalPage={handleApprovalPage} />,
    document: <ApprovalDocument handleApprovalPage={handleApprovalPage} />,
    table: <ApprovalTable handleApprovalPage={handleApprovalPage} />
  };

  return (
    <>
      <PageTitleWrapper>
        <PageHeader
          currentPage={currentPage}
          handleApprovalPage={handleApprovalPage}
        />
      </PageTitleWrapper>

      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={3}
      >
        <Grid item xs={12}>
          {!currentPage || status.getData ? (
            <CircularProgress />
          ) : (
            pages[currentPage]
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default ApprovalManage;
