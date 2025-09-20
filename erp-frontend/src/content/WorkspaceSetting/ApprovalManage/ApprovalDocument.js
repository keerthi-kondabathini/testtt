import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  InputAdornment,
  Stack,
  Typography,
  useTheme
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import SearchIcon from '@mui/icons-material/Search';
import useSearch from 'src/hooks/useSearch';
import { selectApprovalSetting } from 'src/slices/approvalSettingSlice';
import { requestApi } from 'src/mocks/request';
import { selectAppConfigData } from 'src/slices/appConfigSlice';

const ApprovalDocument = ({ handleApprovalPage }) => {
  const theme = useTheme();
  const { approvalSettings } = useSelector(selectApprovalSetting);
  const [loading, setLoading] = useState(false);
  const { documents } = useSelector(selectAppConfigData);
  const { searchTerm, handleSearchChange, filteredItems } =
    useSearch(documents);
  const [checkedItems, setCheckedItems] = useState([]); // Initial state for checkboxes

  const handleCheckboxChange = (approvalDocument) => {
    const newCheckedItems = [...checkedItems];
    const index = newCheckedItems.findIndex(
      (doc) => doc.name === approvalDocument.name
    );

    if (index !== -1) {
      newCheckedItems.splice(index, 1); // If already checked, uncheck it
    } else {
      newCheckedItems.push(approvalDocument); // If not checked, check it
    }

    setCheckedItems(newCheckedItems);
  };

  const handleSelectAll = () => {
    if (checkedItems.length === documents.length) {
      setCheckedItems([]); // Deselect all
    } else {
      setCheckedItems(documents); // Select all
    }
  };

  const handleConfirm = async () => {
    setLoading(true);
    try {
      const createItems = checkedItems
        .filter(
          (item) =>
            !approvalSettings.some((setting) => setting.entity === item.entity)
        )
        .map((item) => ({ entity: item.entity, isActive: false }));

      //filter items to delete
      const deleteItems = approvalSettings.filter(
        (setting) =>
          !checkedItems.some((item) => item.entity === setting.entity)
      );
      // Handle custom rules for deletion
      const customRuleIdsToDelete = deleteItems
        .filter((deleteItem) => deleteItem.custom_rule)
        .map((item) => item?.custom_rule?.id);
      if (createItems.length) {
        const createBulkPaylod = {
          endPoint: 'approval_setting',
          data: { data: createItems }
        };
        await requestApi.createBulkData(createBulkPaylod);
      }
      if (deleteItems.length) {
        const deleteBulkPaylod = {
          endPoint: 'approval_setting',
          ids: { ids: deleteItems.map((item) => item.id) }
        };
        await requestApi.deleteMany(deleteBulkPaylod);
      }
      if (customRuleIdsToDelete.length) {
        const deleteBulkPaylod = {
          endPoint: 'approval_rule',
          ids: { ids: customRuleIdsToDelete }
        };
        await requestApi.deleteMany(deleteBulkPaylod);
      }
      handleApprovalPage('table');
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (approvalSettings.length) {
      const initialCheckedItems = documents.filter((doc) =>
        approvalSettings.some((setting) => setting.entity === doc.entity)
      );
      setCheckedItems(initialCheckedItems);
    }
  }, [approvalSettings, documents]);

  const selectedCount = checkedItems.length;

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={2} alignItems={'center'}>
          <Typography
            variant="body1"
            maxWidth={600}
            width={'100%'}
            textAlign={'center'}
          >
            All your potential <b>approval documents</b>, neatly organized! Let
            us know which ones you need for approval workflows.
          </Typography>
          <Box>
            <CustomTextField
              size="small"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search Documents..."
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="secondary" />
                  </InputAdornment>
                )
              }}
            />
          </Box>
          <Stack
            width={800}
            maxWidth={'90%'}
            gap={1}
            direction={'row'}
            flexWrap={'wrap'}
          >
            {filteredItems.map((approvalDocument, index) => (
              <ChipComponent
                key={index}
                theme={theme}
                approvalDocument={approvalDocument}
                checked={checkedItems.some(
                  (doc) => doc.name === approvalDocument.name
                )}
                handleCheckboxChange={() =>
                  handleCheckboxChange(approvalDocument)
                }
              />
            ))}
          </Stack>
          <Stack direction={'row'} alignItems={'center'} spacing={1}>
            <Typography variant="body1">
              {selectedCount === 0
                ? 'No Documents Selected,'
                : `${selectedCount} Document(s) Selected`}
            </Typography>
            {!searchTerm && (
              <Button
                variant="text"
                onClick={handleSelectAll}
                sx={{
                  p: 0,
                  minWidth: 0,
                  '&:hover': {
                    backgroundColor: 'transparent'
                  },
                  '&:focus': {
                    backgroundColor: 'transparent'
                  },
                  '&:active': {
                    backgroundColor: 'transparent'
                  }
                }}
              >
                {checkedItems.length === documents.length
                  ? 'Deselect All'
                  : 'Select All'}
              </Button>
            )}
          </Stack>
          <Stack spacing={1} alignItems={'center'}>
            <Typography variant="body2">
              All set? Confirm your selection and let's get your approvals
              rolling!
            </Typography>
            <Stack
              direction={'row'}
              spacing={1}
              alignItems={'center'}
              justifyContent={'center'}
            >
              <Button
                disabled={loading}
                startIcon={loading && <CircularProgress size={'1rem'} />}
                variant="contained"
                onClick={handleConfirm}
              >
                Confirm
              </Button>
              <Button
                variant="outlined"
                color="warning"
                disabled={loading}
                onClick={() => handleApprovalPage('table')}
              >
                Cancel
              </Button>
            </Stack>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ApprovalDocument;

const ChipComponent = ({
  theme,
  checked,
  handleCheckboxChange,
  approvalDocument
}) => {
  return (
    <Stack
      // flex={1}
      bgcolor={theme.palette.common.white}
      border={1}
      borderColor={theme.palette.divider}
      borderRadius={0.5}
      direction={'row'}
      alignItems={'center'}
      px={1}
      py={0.5}
      spacing={0.5}
      // minWidth={150}
      // maxWidth="calc(50% - 8px)"
    >
      <Checkbox
        color="primary"
        size="small"
        sx={{ p: 0 }}
        checked={checked}
        onChange={handleCheckboxChange}
      />
      <Typography variant="body1">{approvalDocument?.name}</Typography>
    </Stack>
  );
};
