import {
  Box,
  Checkbox,
  Divider,
  InputAdornment,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { useFormikContext } from 'formik';
import React from 'react';
import { useSelector } from 'react-redux';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import useSearch from 'src/hooks/useSearch';
import ModuleChip from './ModuleChip';
import SearchIcon from '@mui/icons-material/Search';
import { selectModules } from 'src/slices/moduleSlice';

const AllModules = () => {
  const { values, setFieldValue } = useFormikContext();
  const { modules } = useSelector(selectModules);
  const { searchTerm, handleSearchChange, filteredItems } = useSearch(modules);
  const handleAllModulesChange = () => {
    const areAllModulesSelected = modules.every((module) =>
      values.modules.some((selectedModule) => selectedModule.id === module?.id)
    );

    const newModules = areAllModulesSelected ? [] : modules;

    setFieldValue('modules', newModules);
  };

  const isAllModuleChecked = modules.every((module) =>
    values.modules.some((selectedModule) => selectedModule.id === module.id)
  );
  return (
    <>
      <Paper variant="outlined">
        <Stack direction={'row'} spacing={1} py={1} px={2}>
          <Checkbox
            color="primary"
            size="small"
            sx={{ p: 0 }}
            disabled={Boolean(searchTerm)}
            checked={isAllModuleChecked}
            onChange={handleAllModulesChange}
          />
          <Typography variant="h6" gutterBottom>
            All Modules
          </Typography>
        </Stack>
        <Divider />
        <Box py={1} px={2}>
          <CustomTextField
            size="small"
            value={searchTerm}
            placeholder="Search Modules..."
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="secondary" />
                </InputAdornment>
              )
            }}
          />
        </Box>
        <Divider />
        <Stack spacing={1} px={2} py={1}>
          {filteredItems?.map((module) => (
            <ModuleChip key={module?.id} module={module} />
          ))}
          {!filteredItems.length && (
            <Typography color={'error'} variant="h6">
              No Module Found
            </Typography>
          )}
        </Stack>
      </Paper>
    </>
  );
};

export default AllModules;
