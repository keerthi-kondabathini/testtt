import { Checkbox, Paper, Stack, Typography } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import ModuleChip from './ModuleChip';

const ModuleGroup = ({ groupedModule, tag }) => {
  const { values, setFieldValue } = useFormikContext();

  const handleGroupChange = () => {
    const areAllSelected = groupedModule.every((module) =>
      values.modules.some((selectedModule) => selectedModule.id === module?.id)
    );

    const newModules = areAllSelected
      ? values.modules.filter(
          (selectedModule) =>
            !groupedModule.some((module) => module?.id === selectedModule.id)
        )
      : [...values.modules, ...groupedModule];

    setFieldValue('modules', newModules);
  };

  const areAllGroupedModulesSelected = () => {
    return groupedModule.every((module) =>
      values.modules.some((selectedModule) => selectedModule.id === module?.id)
    );
  };

  return (
    <>
      <Paper sx={{ px: 2, py: 1 }} variant="outlined">
        <Stack direction={'row'} spacing={1} mb={1}>
          <Checkbox
            color="primary"
            size="small"
            sx={{ p: 0 }}
            checked={areAllGroupedModulesSelected()}
            onChange={handleGroupChange}
          />
          <Typography variant="h6" textTransform={'capitalize'} gutterBottom>
            {tag}
          </Typography>
        </Stack>
        <Stack direction={'row'} flexWrap={'wrap'} gap={1}>
          {groupedModule.map((module) => (
            <ModuleChip key={module?.id} module={module} />
          ))}
        </Stack>
      </Paper>
    </>
  );
};

export default ModuleGroup;
