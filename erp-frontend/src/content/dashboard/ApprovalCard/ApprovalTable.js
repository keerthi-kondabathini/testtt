import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import ApprovalTableRow from './ApprovalTableRow';
import {
  selectApprovalReqData,
  setCurrentPage
} from 'src/slices/approvalReqSlice';
import { useSelector } from 'react-redux';
import {
  Box,
  CircularProgress,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch } from 'react-redux';
import TableLoader from 'src/components/TableLoader';

const ApprovalTable = () => {
  const dispatch = useDispatch();
  let { approvalRequests, currentPage, hasMore, status } = useSelector(
    selectApprovalReqData
  );

  const fetchMoreData = () => {
    dispatch(setCurrentPage(currentPage + 1));
  };
  return (
    <InfiniteScroll
      dataLength={approvalRequests.length}
      next={fetchMoreData}
      hasMore={hasMore}
      height={approvalRequests.length >= 10 ? 300 : 'auto'}
      loader={
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            marginY: 2
          }}
        >
          <CircularProgress size={18} />
        </Box>
      }
    >
      <Table stickyHeader size="small">
        <TableBody>
          {status.getApprovalReq ? (
            <TableLoader rows={5} cols={3} />
          ) : approvalRequests.length > 0 ? (
            approvalRequests.map((approvalRequest) => (
              <ApprovalTableRow
                key={approvalRequest.id}
                approvalRequest={approvalRequest}
              />
            ))
          ) : (
            <TableRow
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell colSpan={3}>
                <Typography variant="subtitle1">
                  No approval requests at this moment.
                </Typography>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </InfiniteScroll>
  );
};

export default ApprovalTable;
