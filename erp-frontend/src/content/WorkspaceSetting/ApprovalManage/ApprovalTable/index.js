import React, { useEffect } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import ApprovalTableRow from './ApprovalTableRow';
import { useDispatch } from 'react-redux';
import {
  getApprovalSettingAsync,
  selectApprovalSetting
} from 'src/slices/approvalSettingSlice';
import { useSelector } from 'react-redux';
import TableLoader from 'src/components/TableLoader';

const ApprovalTable = () => {
  const dispatch = useDispatch();
  const { approvalSettings, status } = useSelector(selectApprovalSetting);
  useEffect(() => {
    const payload = {
      endPoint: 'approval_setting',
      populate: 'custom_rule'
    };
    dispatch(getApprovalSettingAsync(payload));
  }, [dispatch]);
  return (
    <TableContainer component={Paper}>
      <Table
        sx={{
          minWidth: 600,
          tableLayout: 'fixed'
        }}
        size="small"
      >
        <TableHead>
          <TableRow>
            <TableCell>Approvals</TableCell>
            <TableCell>Rule</TableCell>
            <TableCell>Enabled</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {status.getData ? (
            <TableLoader rows={5} cols={3} />
          ) : (
            approvalSettings.map((approvalSetting) => (
              <ApprovalTableRow
                key={approvalSetting.id}
                approvalSetting={approvalSetting}
              />
            ))
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ApprovalTable;
