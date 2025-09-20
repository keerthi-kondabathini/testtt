import React, { useEffect, useState } from 'react';
import {
  Card,
  Divider,
  CardContent,
  CardHeader,
  Box,
  CircularProgress,
  Typography,
  IconButton
} from '@mui/material';
import InfiniteScroll from 'react-infinite-scroll-component';
import { useDispatch, useSelector } from 'react-redux';
import {
  getAllActivities,
  resetActivityState,
  selectActivity
} from 'src/slices/activitySlice';
import { selectLoggedUserData } from 'src/slices/authSlice';
import {
  getEmployeeAsync,
  resetEmployeeState,
  selectEmployeeData
} from 'src/slices/employeeSlice';
import Scrollbar from 'src/components/Scrollbar';
import ActivityTimelineItem from './ActivityTimelineItem';
import { Timeline } from '@mui/lab';
import { useTranslation } from 'react-i18next';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';

const RecentActivityCard = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { _id: userId } = useSelector(selectLoggedUserData);
  const { activities, hasMore } = useSelector(selectActivity);
  const { employees } = useSelector(selectEmployeeData);
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (userId) {
      const payload = {
        query: { user: userId },
        endPoint: 'employee',
        populate: 'permissions.department',
        select: ['permissions', 'is_workspace_admin']
      };
      dispatch(getEmployeeAsync(payload));
    }
  }, [userId, dispatch]);

  useEffect(() => {
    if (
      employees.length > 0 &&
      (employees?.[0]?.is_workspace_admin ||
        employees?.[0]?.permissions?.length > 0)
    ) {
      const payload = {
        endPoint: 'activity',
        page,
        pagination: true,
        query: {
          action: { $in: ['update', 'create', 'delete'] },
          isActive: true
        }
      };

      if (!employees[0].is_workspace_admin) {
        const permissions = employees[0].permissions || [];
        const entities = permissions.flatMap((permission) =>
          (permission.department?.modules || []).flatMap(
            (module) => module.entities
          )
        );
        payload.query.entity = { $in: entities };
      }

      dispatch(getAllActivities(payload));
    }
  }, [employees, userId, dispatch, page]);

  useEffect(() => {
    return () => {
      dispatch(resetEmployeeState());
      dispatch(resetActivityState());
    };
  }, [userId, dispatch]);

  const fetchMoreData = () => {
    setPage((prevPage) => prevPage + 1);
  };

  return (
    <Card>
      <CardHeader
        title={'Recent Activity'}
        action={
          <IconButton data-drag-handle>
            <DragIndicatorIcon />
          </IconButton>
        }
      />
      <Divider />
      <CardContent>
        {Boolean(activities.length) ? (
          <InfiniteScroll
            dataLength={activities.length}
            next={fetchMoreData}
            hasMore={hasMore}
            height={activities.length >= 10 ? 300 : 'auto'}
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
            <Timeline>
              {activities?.map((activity, index) => (
                <ActivityTimelineItem
                  key={index}
                  entity={activity.entity}
                  action={activity.action}
                  createdAt={activity.createdAt}
                />
              ))}
            </Timeline>
          </InfiniteScroll>
        ) : (
          <Typography variant="subtitle1">
            {t('No Activities Found.')}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentActivityCard;
