import { Avatar, Checkbox, Stack, Typography, useTheme } from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';

const ModuleChip = ({ module }) => {
  const theme = useTheme();
  const { values, setFieldValue } = useFormikContext();
  const handleChange = () => {
    const newModules = values.modules.some(
      (moduleItem) => moduleItem.id === module?.id
    )
      ? values.modules.filter((moduleItem) => moduleItem.id !== module?.id)
      : [...values.modules, module];
    setFieldValue('modules', newModules);
  };

  const isChecked = values.modules.some(
    (moduleItem) => moduleItem.id === module.id
  );
  return (
    <>
      <Stack
        bgcolor={theme.palette.common.white}
        border={1}
        borderColor={theme.palette.divider}
        borderRadius={0.5}
        direction={'row'}
        alignItems={'center'}
        p={1}
        spacing={1}
      >
        <Avatar
          sx={{
            p: 0.3,
            width: 22,
            height: 22,
            '& .MuiAvatar-img': {
              objectFit: 'contain'
            }
          }}
          src={module?.icon}
        />
        <Typography variant="body2">{module?.name}</Typography>
        <Checkbox
          color="primary"
          size="small"
          sx={{ p: 0 }}
          checked={isChecked}
          onChange={handleChange}
        />
      </Stack>
    </>
  );
};

export default ModuleChip;
