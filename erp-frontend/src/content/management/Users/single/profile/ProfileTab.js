/* eslint-disable react/prop-types */
import { CloseRounded, SaveRounded } from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import { Button, Grid, Stack, Tooltip } from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  filterObjectIdFields,
  getAllObjectIdFields,
  transformData
} from 'src/services/commonService';
import { updateUserData } from 'src/slices/authSlice';
import {
  getDataAsync,
  selectData,
  updateDataAsync
} from 'src/slices/dynamicSlice';
import FormField from './FormField';
import FormSection from './FormSection';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';

const sections = [
  { title: 'Overview', key: 'overview', endPoint: 'user' },
  { title: 'Work Information', key: 'work', endPoint: 'employee' },
  { title: 'Personal Details', key: 'personal', endPoint: 'employee' },
  { title: 'Work Experience', key: 'work_experience', endPoint: 'employee' },
  { title: 'Education Details', key: 'education', endPoint: 'employee' }
];

const excludeFields = [
  'id',
  '_id',
  'createdAt',
  'updatedAt',
  'isDeleted',
  'isActive',
  'updatedBy',
  'settings',
  'workspace',
  'avatar',
  'userType',
  'loginRetryLimit',
  'resetPasswordLink',
  'loginReactiveTime'
];

const getFields = (section, userData, employeeData, schema) => {
  // Case were the section.key is overview
  // The fields are the keys of the loginUserData object
  if (section.key === 'overview') {
    // return {
    //   fields: Object?.keys(userData)
    //     ?.filter((key) => !excludeFields.includes(key))
    //     ?.map((key) => ({ [key]: userData?.[key] }))
    // };

    const includeFields = ['username', 'email', 'name'];
    return {
      fields: Object?.keys(userData)
        ?.filter((key) => includeFields.includes(key))
        ?.map((key) => ({ [key]: userData?.[key] }))
    };
  }

  // Case when the section exists in employeeData
  if (employeeData?.[section.key]) {
    return {
      fields: employeeData?.[section?.key]?.map((field) =>
        Object?.keys(field)?.map((key) => ({ [key]: field[key] }))
      )
    };
  }

  if (!schema) {
    return { fields: [] };
  }

  console.log(schema, 'schema');
  const groupedFields = Object?.keys(schema)?.reduce((acc, key) => {
    const groupKey = schema[key]?.options?.group;
    if (groupKey) {
      if (!acc[groupKey]) {
        acc[groupKey] = [];
      }
      acc[groupKey].push(key);
    }
    return acc;
  }, {});

  const sectionFields = Object?.keys(groupedFields)?.map((groupKey) => ({
    key: groupKey,
    fields: groupedFields?.[groupKey]?.map((field) => ({
      [field]: employeeData?.[field]
    }))
  }));

  return (
    sectionFields?.find((sec) => sec?.key === section?.key) || { fields: [] }
  );
};

function ProfileTab({ user }) {
  const dispatch = useDispatch();
  const employee = useSelector(selectData);
  const { schema: employeeSchema } = useEntityPageConfig('employee');
  const [userData, setUserData] = useState(user);
  const [employeeData, setEmployeeData] = useState(employee[0]);
  const [dirtySections, setDirtySections] = useState({});
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setEmployeeData(employee[0]);
    setUserData(user);
  }, [employee, user]);

  useEffect(() => {
    const initDirtySections = sections?.reduce((acc, { key }) => {
      acc[key] = false;
      return acc;
    }, {});
    setDirtySections(initDirtySections);
  }, []);

  const handleChange = useCallback((name, value, sectionKey, fieldIndex) => {
    // set section dirty to update save button
    setDirtySections((prev) => ({ ...prev, [sectionKey]: true }));

    setUserData((prev) =>
      sectionKey === 'overview' ? { ...prev, [name]: value } : prev
    );

    setEmployeeData((prev) => {
      if (sectionKey === 'overview') return prev;

      if (Array.isArray(prev[sectionKey])) {
        const updatedFields = prev[sectionKey]?.map((field, idx) =>
          idx === fieldIndex ? { ...field, [name]: value } : field
        );
        return { ...prev, [sectionKey]: updatedFields };
      } else {
        return { ...prev, [name]: value };
      }
    });
  }, []);

  const handleSaveClick = async () => {
    setIsSaving(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay
      if (dirtySections.overview) {
        dispatch(updateUserData(userData));
      }

      const fieldNames = Object.keys(employeeSchema);
      const AllObjectIdFields = getAllObjectIdFields(
        employeeSchema,
        fieldNames
      );
      const transformedData = transformData(employeeData);
      const filteredData = filterObjectIdFields(
        transformedData,
        AllObjectIdFields
      );

      dispatch(
        updateDataAsync({
          endPoint: 'employee',
          data: filteredData,
          id: employeeData?.id
        })
      );
    } catch (error) {
      console.error('Error saving user data:', error);
    } finally {
      setIsSaving(false);
      setDirtySections({});
    }
  };

  const handleCancelClick = () => {
    // Reset user & employee data to original values
    setUserData(user);
    setEmployeeData(employee[0]);
    setDirtySections({});
  };

  const handleRemoveRow = (sectionKey, index) => {
    setEmployeeData((prev) => ({
      ...prev,
      [sectionKey]: prev[sectionKey]?.filter((_, i) => i !== index)
    }));
    setDirtySections((prev) => ({ ...prev, [sectionKey]: true }));
  };

  const isAnySectionDirty = useMemo(
    () => Object.values(dirtySections).some((isDirty) => isDirty),
    [dirtySections]
  );

  const profileSections = useMemo(
    () =>
      sections?.map((section) => {
        const fields = getFields(
          section,
          userData,
          employeeData,
          employeeSchema
        );
        return { ...section, ...fields };
      }),
    [userData, employeeData, employeeSchema]
  );

  console.log(profileSections, 'profileSections');

  useEffect(async () => {
    setUserData(user);
    dispatch(
      getDataAsync({
        endPoint: 'employee',
        populate: 'user department',
        query: {
          user: user?.id
        }
      })
    );
  }, [user, user?.id]);

  return (
    <Grid container spacing={3}>
      {profileSections?.map((section, index) => (
        <FormSection
          key={index}
          schema={employeeSchema}
          title={section?.title}
          sectionKey={section?.key}
          userData={userData}
          setUserData={setUserData}
          setEmployeeData={setEmployeeData}
          isDirty={dirtySections[section?.key] || false}
          setDirtySections={setDirtySections}
          isSaving={isSaving}
          onSaveClick={handleSaveClick}
        >
          {section?.fields?.map((field, fieldIndex) =>
            // nested fields
            Array.isArray(field) ? (
              <Stack direction="row" gap={1.5} key={fieldIndex}>
                {field?.map((innerField, innerIndex) => (
                  <FormField
                    key={innerIndex}
                    value={innerField?.[Object?.keys(innerField)?.[0]]}
                    name={Object?.keys(innerField)?.[0]}
                    onChange={(name, value) => {
                      handleChange(name, value, section?.key, fieldIndex);
                    }}
                    fieldSchema={employeeSchema?.[section?.key]}
                  />
                ))}
                <Tooltip title="Remove Row">
                  <Button
                    color="error"
                    variant="contained"
                    onClick={() => handleRemoveRow(section?.key, fieldIndex)}
                  >
                    <CloseRounded size="small" />
                  </Button>
                </Tooltip>
              </Stack>
            ) : (
              <FormField
                key={fieldIndex}
                value={field?.[Object?.keys(field)?.[0]]}
                name={Object?.keys(field)?.[0]}
                onChange={(name, value) => {
                  handleChange(name, value, section?.key);
                }}
                fieldSchema={employeeSchema?.[Object?.keys(field)?.[0]]}
              />
            )
          )}
        </FormSection>
      ))}
      <Grid item xs={12}>
        <Stack
          direction="row"
          gap={1.5}
          my={4}
          sx={{ justifyContent: 'center' }}
        >
          <LoadingButton
            variant="outlined"
            onClick={handleCancelClick}
            disabled={!isAnySectionDirty}
          >
            Cancel Changes
          </LoadingButton>
          <LoadingButton
            startIcon={<SaveRounded />}
            loading={isSaving}
            variant="contained"
            onClick={handleSaveClick}
            disabled={!isAnySectionDirty}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </LoadingButton>
        </Stack>
      </Grid>
    </Grid>
  );
}

export default ProfileTab;
