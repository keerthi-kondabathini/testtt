import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import AddIcon from '@mui/icons-material/Add';
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import { Formik, FieldArray } from 'formik';
import StageChip from './StageChip';
import ApprovalReviewer from './ApprovalReviewer';
import { requestApi } from 'src/mocks/request';
import {
  setApprovalSettings,
  updateApprovalSettingAsync
} from 'src/slices/approvalSettingSlice';
import { useDispatch } from 'react-redux';
import { capitalizeAndRemoveChar } from 'src/services/commonService';
const filterDataForSubmission = (values) => {
  return {
    name: values.name || '',
    entity: values.entity || '',
    stages: values.stages.map((stage) => ({
      stage_num: stage.stage_num || 1, // Default to 1 if stage_num is missing
      reviewers: stage.reviewers.map((reviewer) => ({
        approvers: reviewer.approvers.map((approver) => {
          const approverData = {
            title: approver.title || '',
            role: approver.role,
            user_preference: approver.user_preference.map((user) => user.id)
          };

          if (approver.department) {
            approverData.department = approver.department;
          }

          return approverData;
        }),
        conditions: reviewer.conditions || []
      }))
    })),
    isActive: values.stages.length > 0
  };
};

const ApprovalForm = ({ approvalSetting, handleModal }) => {
  const dispatch = useDispatch();
  const [activeStage, setACtiveStage] = useState(null);
  const [options, setOptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleActiveStage = (stage) => {
    setACtiveStage(stage);
  };

  const handlePushStage = (push, values) => {
    const stage_num = values.stages.length + 1;
    push({ stage_num, reviewers: [] });
    handleActiveStage({ stage: stage_num, stageIdx: stage_num - 1 });
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // First API call to get modules
        const modulePayload = {
          endPoint: 'modules',
          query: { entities: { $in: [approvalSetting.entity] } }
        };

        const moduleResponse = await requestApi.getData(modulePayload);
        let moduleIds = [];

        if (moduleResponse?.data?.data?.length) {
          moduleIds = moduleResponse.data.data.map((module) => module.id);
        }

        // If modules were found, make the department API call
        let departments = [];
        if (moduleIds.length > 0) {
          const departmentPayload = {
            endPoint: 'departments',
            query: { modules: { $in: moduleIds } }
          };

          const departmentResponse = await requestApi.getData(
            departmentPayload
          );

          if (departmentResponse?.data?.data?.length) {
            departments = departmentResponse.data.data;
          }
        }

        // Query for employees including workspace admins regardless of department/module results
        const employeePayload = {
          endPoint: 'employee',
          populate: 'user permissions.department permissions.role',
          select: ['permissions', 'user', 'is_workspace_admin'],
          query: {
            $or: [
              {
                'permissions.department': {
                  $in: departments.map((department) => department.id)
                }
              },
              { is_workspace_admin: true }
            ]
          }
        };

        const employeeResponse = await requestApi.getData(employeePayload);

        // Fetch roles
        const rolesPayload = {
          endPoint: 'role',
          select: ['name'],
          query: {
            name: { $in: ['Approve', 'Department_Admin', 'Workspace_Admin'] }
          }
        };

        const rolesResponse = await requestApi.getData(rolesPayload);

        if (employeeResponse?.data?.data && rolesResponse?.data?.data) {
          const roles = rolesResponse?.data?.data;
          const employees = employeeResponse?.data?.data;

          // Initialize arrays for auto-complete data and workspace admins
          const autoCompleteData = [];
          const workspaceAdmins = [];

          // Separate out the workspace admins first
          employees.forEach((employee) => {
            if (employee.is_workspace_admin) {
              workspaceAdmins.push(employee.user);
            }
          });

          // Process roles except for 'Workspace_Admin' first
          if (departments.length) {
            roles.forEach((role) => {
              if (role.name !== 'Workspace_Admin') {
                departments.forEach((department) => {
                  const filteredEmployees = employees.filter((employee) => {
                    if (
                      employee.is_workspace_admin &&
                      role.name !== 'Workspace_Admin'
                    ) {
                      // Exclude workspace admins for other roles
                      return false;
                    }

                    const permissions = employee.permissions;
                    return permissions.some(
                      (permission) =>
                        permission?.department?.id.toString() ===
                          department.id.toString() &&
                        permission?.role?.name.toString() === role.name
                    );
                  });

                  if (filteredEmployees.length > 0) {
                    autoCompleteData.push({
                      title: `${role.name}-${department.name}`,
                      role: role.id,
                      department: department.id,
                      user_preference: filteredEmployees.map(
                        (employee) => employee.user
                      )
                    });
                  }
                });
              }
            });
          }

          // Process 'Workspace_Admin' role and push it at the end
          roles.forEach((role) => {
            if (role.name === 'Workspace_Admin') {
              if (workspaceAdmins.length > 0) {
                autoCompleteData.push({
                  title: 'Workspace-Admin',
                  role: role.id,
                  user_preference: workspaceAdmins
                });
              }
            }
          });

          // Store the result in the autoCompleteOptions state variable
          setOptions(autoCompleteData);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [approvalSetting.entity]);
  const handleFormSubmit = async (values) => {
    try {
      const filteredData = filterDataForSubmission(values);
      const payload = {
        endPoint: 'approval_rule',
        data: filteredData
      };
      if (approvalSetting.custom_rule) {
        payload.id = approvalSetting.custom_rule.id;
        const updateApprovalRuleResponse = await requestApi.updateData(payload);
        if (updateApprovalRuleResponse?.data) {
          const approvalSettingPayload = {
            id: approvalSetting.id,
            updateData: {
              ...approvalSetting,
              custom_rule: {
                id: approvalSetting.custom_rule.id,
                ...values
              }
            }
          };
          dispatch(setApprovalSettings(approvalSettingPayload));
        }
      } else {
        const approvalRuleResponse = await requestApi.createData(payload);
        if (approvalRuleResponse?.data) {
          const approvalSettingPayload = {
            endPoint: 'approval_setting',
            id: approvalSetting.id,
            localUpdataData: {
              ...approvalSetting,
              custom_rule: {
                id: approvalRuleResponse?.data?.id,
                ...values
              }
            },
            data: {
              custom_rule: approvalRuleResponse?.data?.id
            }
          };
          await dispatch(updateApprovalSettingAsync(approvalSettingPayload));
        }
      }
      handleModal();
    } catch (error) {
      // Handle error
      console.error('Error submitting form:', error);
    }
  };

  return (
    <Formik
      initialValues={{
        entity: approvalSetting?.entity,
        name:
          approvalSetting?.custom_rule?.name ||
          `Rule for ${capitalizeAndRemoveChar(approvalSetting?.entity)}`,
        stages: approvalSetting?.custom_rule?.stages || []
      }}
      onSubmit={handleFormSubmit}
    >
      {({ values, handleChange, handleSubmit, isSubmitting }) => (
        <form onSubmit={handleSubmit}>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <CustomTextField
                name="name"
                label={'Rule Name'}
                value={values.name}
                onChange={handleChange}
              />
            </Grid>
            <Grid item xs={12}>
              <Stack
                direction={'row'}
                alignItems={'center'}
                flexWrap={'wrap'}
                gap={0.5}
              >
                {values.stages.length > 0 && (
                  <Tooltip title={'Info About Stages'}>
                    <IconButton size="small" color="primary">
                      <InfoOutlinedIcon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                )}
                <FieldArray name="stages">
                  {({ push, remove }) => (
                    <>
                      {values.stages.map((stage, stageIdx) => (
                        <StageChip
                          key={`Stage_${stageIdx}`}
                          remove={remove}
                          stageIdx={stageIdx}
                          stage={stage.stage_num}
                          activeStage={activeStage?.stage}
                          handleActiveStage={handleActiveStage}
                        />
                      ))}
                      <Button
                        variant="text"
                        size="small"
                        startIcon={<AddIcon fontSize="small" />}
                        onClick={() => handlePushStage(push, values)}
                      >
                        Add Stage
                      </Button>
                    </>
                  )}
                </FieldArray>
              </Stack>
            </Grid>
            {activeStage && (
              <Grid item xs={12}>
                <Typography variant="subtitle1" mb={1}>
                  Reviewers
                </Typography>
                <Grid container spacing={1}>
                  <Grid item xs={12}>
                    <Stack spacing={1}>
                      <FieldArray
                        name={`stages.${activeStage.stageIdx}.reviewers`}
                      >
                        {({ push, remove }) => (
                          <>
                            {values.stages[activeStage.stageIdx].reviewers.map(
                              (reviewer, reviewerIdx) => (
                                <ApprovalReviewer
                                  key={`reviewer_${reviewerIdx}`}
                                  options={options}
                                  reviewer={reviewer}
                                  entity={approvalSetting.entity}
                                  path={`stages.${activeStage.stageIdx}.reviewers.${reviewerIdx}`}
                                  removeReviewer={() => remove(reviewerIdx)}
                                  loading={loading}
                                />
                              )
                            )}
                            <Box>
                              <Button
                                variant="text"
                                size="small"
                                startIcon={<AddIcon fontSize="small" />}
                                onClick={() =>
                                  push({ approvers: [], conditions: [] })
                                }
                              >
                                {values.stages[activeStage.stageIdx].reviewers
                                  .length > 0
                                  ? 'Need additional reviewer'
                                  : 'Add reviewer'}
                              </Button>
                            </Box>
                          </>
                        )}
                      </FieldArray>
                    </Stack>
                  </Grid>
                </Grid>
              </Grid>
            )}
            <Grid item xs={12} display={'flex'} justifyContent={'center'}>
              <Button
                startIcon={
                  isSubmitting ? (
                    <CircularProgress size="1rem" />
                  ) : (
                    <AddIcon fontSize="small" />
                  )
                }
                disabled={isSubmitting}
                type="submit"
                variant="contained"
              >
                Save
              </Button>
            </Grid>
          </Grid>
        </form>
      )}
    </Formik>
  );
};

export default ApprovalForm;
