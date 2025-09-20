import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Divider,
  Card,
  CardContent,
  CardHeader,
  IconButton
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import ApprovalTable from './ApprovalTable';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { selectLoggedUserData } from 'src/slices/authSlice';
import {
  getApprovalReqAsync,
  resetApprovalReqState,
  selectApprovalReqData
} from 'src/slices/approvalReqSlice';

const ApprovalCard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { id: userId } = useSelector(selectLoggedUserData);
  const { currentPage } = useSelector(selectApprovalReqData);

  useEffect(() => {
    const payload = {
      endPoint: 'approval_request',
      page: currentPage,
      pagination: true,
      populate: 'requested_by',
      query: {
        approvers: { $in: [userId] },
        isActive: true
      }
    };
    dispatch(getApprovalReqAsync(payload));
  }, [dispatch, userId, currentPage]);

  useEffect(() => {
    return () => dispatch(resetApprovalReqState());
  }, [dispatch]);

  return (
    <Card variant="outlined">
      <CardHeader
        title={t('Approvals')}
        action={
          <IconButton data-drag-handle>
            <DragIndicatorIcon />
          </IconButton>
        }
      />
      <Divider />
      <CardContent>
        <ApprovalTable />
      </CardContent>
    </Card>
  );
};

export default ApprovalCard;
