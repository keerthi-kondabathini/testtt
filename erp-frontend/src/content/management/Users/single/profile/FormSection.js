/* eslint-disable react/prop-types */
import { AddRounded, SaveRounded, UploadTwoTone } from '@mui/icons-material';
import { LoadingButton } from '@mui/lab';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Grid,
  IconButton,
  Stack,
  styled,
  Tooltip,
  Typography
} from '@mui/material';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDispatch } from 'react-redux';
import Scrollbar from 'src/components/Scrollbar';
import { ButtonUploadWrapper } from 'src/components/Styled';
import { requestApi } from 'src/mocks/request';
import { updateUserData } from 'src/slices/authSlice';

const AvatarWrapper = styled(Card)(({ theme }) => ({
  position: 'relative',
  overflow: 'visible',
  display: 'inline-block',

  '.MuiAvatar-root': {
    width: `${theme.spacing(16)}`,
    height: `${theme.spacing(16)}`
  }
}));

const Input = styled('input')({
  display: 'none'
});

const FormSection = ({
  schema,
  title,
  sectionKey,
  userData,
  setUserData,
  setEmployeeData,
  isDirty,
  setDirtySections,
  isSaving,
  onSaveClick,
  children
}) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [isUploading, setIsUploading] = useState(false);

  const { itemsSchema, itemTableHeads } = useMemo(() => {
    let itemsSchema = {};
    let itemTableHeads = [];

    if (sectionKey === 'work_experience' || sectionKey === 'education') {
      if (schema?.[sectionKey]?.instance === 'Object') {
        itemsSchema = schema?.[sectionKey]?.schema;
      } else {
        itemsSchema =
          schema?.[sectionKey]?.$embeddedSchemaType?.schema?.paths || {};
      }

      const filteredKeys = Object?.keys(itemsSchema)?.filter(
        (key) => key !== '_id' && key !== 'id'
      );

      return {
        itemsSchema: itemsSchema,
        itemTableHeads: filteredKeys
      };
    }

    return { itemsSchema, itemTableHeads };
  }, [sectionKey, schema]);

  const handleUploadAvatar = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      // reader.onloadend = () => {
      //   setUserData((prev) => ({ ...prev, avatar: reader.result }));
      // };
      reader.readAsDataURL(file);

      const formData = new FormData();
      formData.append('files', file);

      try {
        const response = await requestApi.uploadFile(formData);
        if (response?.status === 'SUCCESS') {
          const imageLink = response.data.uploadSuccess[0].path;
          setUserData((prev) => ({ ...prev, avatar: imageLink }));
          dispatch(updateUserData({ ...userData, avatar: imageLink }));
        } else {
          throw new Error('Failed to update profile photo');
        }
      } catch (error) {
        console.error('Error uploading avatar:', error);
      }
    }
  };

  const handleAddRow = (sectionKey) => {
    const newItem = itemTableHeads.reduce((acc, key) => {
      acc[key] = '';
      return acc;
    }, {});

    setEmployeeData((prevEmployeeData) => {
      return {
        ...prevEmployeeData,
        [sectionKey]: [...prevEmployeeData[sectionKey], newItem]
      };
    });
    setDirtySections((prev) => ({ ...prev, [sectionKey]: true }));
  };

  return (
    <Grid item xs={12}>
      <Card>
        <Box
          p={3}
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          <Box>
            <Typography variant="h4" gutterBottom>
              {t(title)}
            </Typography>
          </Box>
          {/* <LoadingButton
            startIcon={<SaveRounded />}
            onClick={onSaveClick}
            disabled={!isDirty}
          >
            Save
          </LoadingButton> */}
        </Box>
        <Divider />
        <CardContent sx={{ p: 4, height: '100% !important' }}>
          {sectionKey === 'overview' ? (
            <Grid container>
              <Grid item xs={12} sm={3}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    mb: { xs: 2 }
                  }}
                >
                  <AvatarWrapper>
                    <Avatar
                      variant="rounded"
                      alt={userData?.name}
                      src={userData?.avatar}
                      sx={{ marginX: 'auto' }}
                    />
                    <ButtonUploadWrapper>
                      <label htmlFor="icon-button-file">
                        <IconButton component="span" color="primary">
                          {isUploading ? (
                            <CircularProgress color="primary" size="small" />
                          ) : (
                            <UploadTwoTone />
                          )}
                        </IconButton>
                        <Input
                          accept="image/*"
                          id="icon-button-file"
                          name="icon-button-file"
                          type="file"
                          onChange={(e) => handleUploadAvatar(e)}
                        />
                      </label>
                    </ButtonUploadWrapper>
                  </AvatarWrapper>
                </Box>
              </Grid>
              <Grid container spacing={2} xs={12} sm={9}>
                {children}
              </Grid>
            </Grid>
          ) : sectionKey === 'work' || sectionKey === 'personal' ? (
            <Grid container spacing={2} xs={12}>
              {children}
            </Grid>
          ) : (
            <Scrollbar horizontal>
              <Stack gap={1.5} sx={{ py: 2 }}>
                {children}
                <Box>
                  <Tooltip title="Add Row">
                    <Button
                      type="button"
                      color="primary"
                      variant="contained"
                      onClick={() => handleAddRow(sectionKey)}
                    >
                      <AddRounded />
                    </Button>
                  </Tooltip>
                </Box>
              </Stack>
            </Scrollbar>
          )}
        </CardContent>
      </Card>
    </Grid>
  );
};

export default FormSection;
