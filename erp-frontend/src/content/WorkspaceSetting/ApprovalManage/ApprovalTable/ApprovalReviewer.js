import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Divider,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  Stack,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useFormikContext } from 'formik';
import ApproverCondition from './ApproverCondition';
import AddUserPreference from './AddUserPreference';
import SelectedApproverChip from './SelectedApproverChip';

const ApprovalReviewer = ({
  reviewer,
  path,
  removeReviewer,
  options,
  loading,
  entity
}) => {
  const { setFieldValue } = useFormikContext();
  const [selectedApprovers, setSelectedApprovers] = useState([]);
  const handleChange = (event) => {
    const value = event.target.value;
    const updatedValue = value.map((val) => {
      const approver = reviewer?.approvers?.find(
        (approver) =>
          approver.title.toLowerCase().trim() === val.title.toLowerCase().trim()
      );
      if (approver) {
        return approver;
      } else {
        return {
          title: val.title,
          role: val.role,
          ...(val.department && {
            department: val.department
          }),
          user_preference: []
        };
      }
    });

    // // Update state and Formik field
    setSelectedApprovers(value);
    setFieldValue(`${path}.approvers`, updatedValue);
  };

  const checkIsChecked = (option) => {
    return (
      reviewer?.approvers?.some(
        (approver) => approver.title === option.title
      ) || false
    );
  };

  useEffect(() => {
    if (options.length) {
      const approverTitles =
        reviewer?.approvers?.map((approver) =>
          approver.title.toLowerCase().trim()
        ) || [];
      const selectedOptions = options.filter((option) =>
        approverTitles.includes(option.title.toLowerCase().trim())
      );
      if (selectedOptions.length) setSelectedApprovers(selectedOptions);
    }
  }, [options]);

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={1}>
          <FormControl fullWidth>
            <InputLabel id="approvers-select-label">Approvers</InputLabel>
            <Select
              multiple
              value={selectedApprovers}
              onChange={handleChange}
              input={<OutlinedInput label="Approvers" />}
              renderValue={(selected) => (
                <Stack
                  gap={0.5}
                  alignItems={'center'}
                  direction="row"
                  flexWrap={'wrap'}
                  onClick={(event) => event.stopPropagation()}
                >
                  {selected.map((value, index) => (
                    <SelectedApproverChip
                      key={value.title}
                      value={value}
                      approvers={reviewer?.approvers}
                      showOr={index < selected.length - 1}
                    />
                  ))}
                </Stack>
              )}
              fullWidth
            >
              {loading && (
                <MenuItem>
                  <ListItemText primary={'Loading...'} />
                </MenuItem>
              )}
              {!loading &&
                options.map((option) => (
                  <MenuItem key={option.title} value={option}>
                    <Checkbox
                      checked={checkIsChecked(option)}
                      style={{ marginRight: 8 }}
                    />
                    <ListItemText primary={option.title} />
                    <AddUserPreference
                      option={option}
                      approvers={reviewer?.approvers || []}
                      path={`${path}.approvers`}
                    />
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
          {reviewer?.conditions?.length > 0 && (
            <Typography variant="subtitle1">
              Approvers will approve under the following conditions:
            </Typography>
          )}
          <ApproverCondition
            conditionArr={reviewer.conditions}
            path={`${path}.conditions`}
            entity={entity}
            btnName="Add Condition"
          />
          <Divider />
          <Box display="flex" justifyContent="flex-end">
            <Button
              variant="text"
              size="small"
              color="error"
              onClick={removeReviewer}
            >
              Remove Reviewer
            </Button>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ApprovalReviewer;
