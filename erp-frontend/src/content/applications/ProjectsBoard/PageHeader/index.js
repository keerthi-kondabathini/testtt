import React from 'react';
import { IconButton, Paper, Stack, Tooltip, useTheme } from '@mui/material';

import SearchFilterSort from './SearchFilterSort';
import ProjectList from './ProjectsList';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import AddMember from './AddMember';
const viewOptions = [
  { value: 'list', title: 'List view', icon: '/listview.svg' },
  { value: 'kanban', title: 'Kanban view', icon: '/kanban.svg' },
  { value: 'gantt', title: 'Gantt view', icon: '/gantt.svg' }
];
const PageHeader = ({ setCurrentView, currentView }) => {
  const theme = useTheme();
  return (
    <>
      <Stack spacing={2}>
        <Stack direction={'row'} justifyContent={'space-between'}>
          <ProjectList />
          <Stack direction={'row'} alignItems={'center'} spacing={1}>
            <AddMember />
            <Paper>
              {viewOptions.map((option) => (
                <Tooltip key={option.value} title={option.title}>
                  <IconButton
                    onClick={() => setCurrentView(option.value)}
                    sx={{
                      backgroundColor:
                        currentView === option.value
                          ? theme.palette.primary.light
                          : ''
                    }}
                  >
                    <img
                      src={option.icon}
                      alt={option.title}
                      width={20}
                      height={24}
                    />
                  </IconButton>
                </Tooltip>
              ))}
            </Paper>
            <IconButton>
              <SettingsOutlinedIcon />
            </IconButton>
          </Stack>
        </Stack>
        <SearchFilterSort />
      </Stack>
    </>
  );
};

export default PageHeader;
