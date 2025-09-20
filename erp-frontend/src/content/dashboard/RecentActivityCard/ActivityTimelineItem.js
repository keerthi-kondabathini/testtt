import React from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import TimelineItem from '@mui/lab/TimelineItem';
import TimelineOppositeContent from '@mui/lab/TimelineOppositeContent';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineDot from '@mui/lab/TimelineDot';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import PropTypes from 'prop-types';
import { styled } from '@mui/system';
import moment from 'moment';

const LabelWrapper = styled(Box)(
  ({ theme }) => `
      font-size: ${theme.typography.pxToRem(10)};
      font-weight: bold;
      text-transform: uppercase;
      border-radius: ${theme.general.borderRadiusSm};
      padding: ${theme.spacing(0.5, 1)};
    `
);

const formatDate = (value) => {
  return moment(value).format('MMMM DD');
};

const ActivityTimelineItem = ({ entity, action, createdAt }) => {
  const theme = useTheme();

  return (
    <TimelineItem sx={{ p: 0 }}>
      <TimelineOppositeContent
        sx={{ width: '85px', flex: 'none' }}
        color="text.secondary"
      >
        {formatDate(createdAt)}
      </TimelineOppositeContent>
      <TimelineSeparator sx={{ position: 'relative' }}>
        <TimelineDot
          sx={{ marginTop: 0, top: theme.spacing(1.2) }}
          variant="outlined"
          color="primary"
        />
        <TimelineConnector />
      </TimelineSeparator>
      <TimelineContent sx={{ pb: 4 }}>
        <LabelWrapper
          component="span"
          sx={{
            background: `${
              action === 'create'
                ? theme.colors.success.main
                : theme.colors.warning.main
            }`,
            color: `${theme.palette.getContrastText(theme.colors.success.dark)}`
          }}
        >
          {action}
        </LabelWrapper>
        <Typography sx={{ pt: 1 }} variant="body2" color="text.primary">
          {entity}
        </Typography>
      </TimelineContent>
    </TimelineItem>
  );
};

ActivityTimelineItem.propTypes = {
  entity: PropTypes.string.isRequired,
  action: PropTypes.string.isRequired,
  createdAt: PropTypes.string.isRequired
};

export default ActivityTimelineItem;
