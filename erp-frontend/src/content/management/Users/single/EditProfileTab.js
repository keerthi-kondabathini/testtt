// import React, { useEffect, useState } from 'react';

// import {
//   Grid,
//   Typography,
//   CardContent,
//   Card,
//   Box,
//   Divider,
//   Button
// } from '@mui/material';
// import { useTranslation } from 'react-i18next';
import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
import DoneTwoToneIcon from '@mui/icons-material/DoneTwoTone';
// import Text from 'src/components/Text';
// import Label from 'src/components/Label';
// import { useSelector } from 'react-redux';
// import { selectLoggedUserData } from 'src/slices/authSlice';

// function EditProfileTab() {
//   const { t } = useTranslation();
//   const [showModel, setShowModel] = useState(false);
// const loginUserData = useSelector(selectLoggedUserData);

//   return (
//     <Grid container spacing={3}>
//       <Grid item xs={12}>
//         <Card>
//           <Box
//             p={3}
//             display="flex"
//             alignItems="center"
//             justifyContent="space-between"
//           >
//             <Box>
//               <Typography variant="h4" gutterBottom>
//                 {t('Personal Details')}
//               </Typography>
//               <Typography variant="subtitle2">
//                 {t('Manage informations related to your personal details')}
//               </Typography>
//             </Box>
//             <Button variant="text" startIcon={<EditTwoToneIcon />}>
//               {t('Edit')}
//             </Button>
//           </Box>
//           <Divider />
//           <CardContent
//             sx={{
//               p: 4
//             }}
//           >
//             <Typography variant="subtitle2">
//               <Grid container spacing={0}>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} pb={2}>
//                     {t('Name')}:
//                   </Box>
//                 </Grid>
//                 <Grid item xs={12} sm={8} md={9}>
//                   <Text color="black">
//                     <b>{loginUserData?.name}</b>
//                   </Text>
//                 </Grid>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} pb={2}>
//                     {t('Date of birth')}:
//                   </Box>
//                 </Grid>
//                 <Grid item xs={12} sm={8} md={9}>
//                   <Text color="black">
//                     <b>15 March 1977</b>
//                   </Text>
//                 </Grid>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} pb={2}>
//                     {t('Address')}:
//                   </Box>
//                 </Grid>
//                 <Grid item xs={12} sm={8} md={9}>
//                   <Box
//                     sx={{
//                       maxWidth: { xs: 'auto', sm: 300 }
//                     }}
//                   >
//                     <Text color="black">
//                       1749 High Meadow Lane, SEQUOIA NATIONAL PARK, California,
//                       93262
//                     </Text>
//                   </Box>
//                 </Grid>
//               </Grid>
//             </Typography>
//           </CardContent>
//         </Card>
//       </Grid>
// <Grid item xs={12}>
//   <Card>
//     <Box
//       p={3}
//       display="flex"
//       alignItems="center"
//       justifyContent="space-between"
//     >
//       <Box>
//         <Typography variant="h4" gutterBottom>
//           {t('Account Settings')}
//         </Typography>
//         <Typography variant="subtitle2">
//           {t('Manage details related to your account')}
//         </Typography>
//       </Box>
//       <Button variant="text" startIcon={<EditTwoToneIcon />}>
//         {t('Edit')}
//       </Button>
//     </Box>
//     <Divider />
//     <CardContent
//       sx={{
//         p: 4
//       }}
//     >
//       <Typography variant="subtitle2">
//         <Grid container spacing={0}>
//           <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//             <Box pr={3} pb={2}>
//               {t('Language')}:
//             </Box>
//           </Grid>
//           <Grid item xs={12} sm={8} md={9}>
//             <Text color="black">
//               <b>English (US)</b>
//             </Text>
//           </Grid>
//           <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//             <Box pr={3} pb={2}>
//               {t('Timezone')}:
//             </Box>
//           </Grid>
//           <Grid item xs={12} sm={8} md={9}>
//             <Text color="black">
//               <b>GMT +2</b>
//             </Text>
//           </Grid>
//           <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//             <Box pr={3} pb={2}>
//               {t('Account status')}:
//             </Box>
//           </Grid>
//           <Grid item xs={12} sm={8} md={9}>
//             <Label color="success">
//               <DoneTwoToneIcon fontSize="small" />
//               <b>
//                 {loginUserData?.isActive === true
//                   ? t('Active')
//                   : t('InActive')}
//               </b>
//             </Label>
//           </Grid>
//         </Grid>
//       </Typography>
//     </CardContent>
//   </Card>
// </Grid>
// <Grid item xs={12}>
//   <Card>
//     <Box
//       p={3}
//       display="flex"
//       alignItems="center"
//       justifyContent="space-between"
//     >
//       <Box>
//         <Typography variant="h4" gutterBottom>
//           {t('Email Addresses')}
//         </Typography>
//         <Typography variant="subtitle2">
//           {t('Manage details related to your associated email addresses')}
//         </Typography>
//       </Box>
//       <Button
//         variant="text"
//         startIcon={<EditTwoToneIcon />}
//         onClick={() => setShowModel((prev) => !prev)}
//       >
//         {t('Edit')}
//       </Button>
//     </Box>
//     <Divider />
//     <CardContent
//       sx={{
//         p: 4
//       }}
//     >
//       <Typography variant="subtitle2">
//         <Grid container spacing={0}>
//           <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//             <Box pr={3} pb={2}>
//               {t('Email ID')}:
//             </Box>
//           </Grid>
//           <Grid item xs={12} sm={8} md={9}>
//             <Text color="black">
//               <b>{loginUserData?.email}</b>
//             </Text>
//             <Box pl={1} component="span">
//               <Label color="success">{t('Primary')}</Label>
//             </Box>
//           </Grid>
//         </Grid>
//       </Typography>
//     </CardContent>
//   </Card>
// </Grid>
//     </Grid>
//   );
// }

// export default EditProfileTab;

import React, { useState, useEffect } from 'react';
import {
  Grid,
  Typography,
  CardContent,
  Card,
  Box,
  Divider,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress
} from '@mui/material';
import { useTranslation } from 'react-i18next';
// import EditTwoToneIcon from '@mui/icons-material/EditTwoTone';
// import DoneTwoToneIcon from '@mui/icons-material/DoneTwoToneIcon';
// import CloseTwoToneIcon from '@mui/icons-material/CloseTwoToneIcon';
import Text from 'src/components/Text';
import Label from 'src/components/Label';
import { useSelector, useDispatch } from 'react-redux';
import { selectLoggedUserData, updateUserData } from 'src/slices/authSlice';

function EditProfileTab() {
  const { t } = useTranslation();
  const [editMode, setEditMode] = useState(false);
  const loginUserData = useSelector(selectLoggedUserData);
  const [userData, setUserData] = useState(loginUserData);
  const [isSaving, setIsSaving] = useState(false);
  const dispatch = useDispatch();

  const handleEditClick = () => {
    setEditMode(!editMode);
  };

  const handleChange = (event) => {
    setUserData({ ...userData, [event.target.name]: event.target.value });
  };

  const handleSaveClick = async () => {
    setIsSaving(true); // Show saving progress indicator
    try {
      // Simulate API call to update user data
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay
      dispatch(updateUserData(userData)); // Dispatch action to update user data in store
    } catch (error) {
      console.error('Error saving user data:', error);
      // Handle errors appropriately (e.g., show error message)
    } finally {
      setIsSaving(false); // Hide saving progress indicator
      setEditMode(false); // Exit edit mode after successful save
    }
  };

  const handleCancelClick = () => {
    setUserData(loginUserData); // Reset user data to original values
    setEditMode(false);
  };

  useEffect(() => {
    setUserData(loginUserData); // Update local state on user data changes in store
  }, [loginUserData]);

  return (
    <Grid container spacing={3}>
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
                {t('Personal Details')}
              </Typography>
              <Typography variant="subtitle2">
                {t('Manage informations related to your personal details')}
              </Typography>
            </Box>
            {editMode ? (
              <IconButton onClick={handleSaveClick} disabled={isSaving}>
                {isSaving ? (
                  <LinearProgress color="secondary" size="small" />
                ) : (
                  <DoneTwoToneIcon />
                )}
              </IconButton>
            ) : (
              <Button
                variant="text"
                startIcon={<EditTwoToneIcon />}
                onClick={handleEditClick}
              >
                {t('Edit')}
              </Button>
            )}
          </Box>
          <Divider />
          <CardContent sx={{ p: 4 }}>
            <Typography variant="subtitle2">
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Name')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  {editMode ? (
                    <TextField
                      name="name"
                      label={t('Name')}
                      value={userData.name}
                      onChange={handleChange}
                      fullWidth
                    />
                  ) : (
                    <Text color="black">
                      <b>{userData.name}</b>
                    </Text>
                  )}
                </Grid>
                {/* Repeat for other editable fields (Date of birth, Address) */}
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('UserName')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  {editMode ? (
                    <TextField
                      name="username" // Assuming you have dateOfBirth in userData
                      label={t('UserName')}
                      value={userData.username}
                      onChange={handleChange}
                      fullWidth
                    />
                  ) : (
                    <Text color="black">
                      <b>{userData.username}</b>
                    </Text>
                  )}
                </Grid>
                {/* <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Address')}:
                  </Box>
                </Grid> */}
                {/* <Grid item xs={12} sm={8} md={9}>
                  {editMode ? (
                    <TextField
                      name="address"
                      label={t('Address')}
                      value={userData.address}
                      onChange={handleChange}
                      fullWidth
                      multiline
                      rows={3} // Adjust for desired number of rows
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <Typography variant="caption">
                              {t('Max. 250 characters')}
                            </Typography>
                          </InputAdornment>
                        )
                      }}
                    />
                  ) : (
                    <Box sx={{ maxWidth: { xs: 'auto', sm: 300 } }}>
                      <Text color="black">
                        <b>{userData.address}</b>
                      </Text>
                    </Box>
                  )}
                </Grid> */}
              </Grid>
            </Typography>
          </CardContent>
        </Card>
      </Grid>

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
                {t('Account Settings')}
              </Typography>
              <Typography variant="subtitle2">
                {t('Manage details related to your account')}
              </Typography>
            </Box>
            {editMode ? (
              <IconButton onClick={handleSaveClick} disabled={isSaving}>
                {isSaving ? (
                  <LinearProgress color="secondary" size="small" />
                ) : (
                  <DoneTwoToneIcon />
                )}
              </IconButton>
            ) : (
              <Button
                variant="text"
                startIcon={<EditTwoToneIcon />}
                onClick={handleEditClick}
              >
                {t('Edit')}
              </Button>
            )}
          </Box>
          <Divider />
          <CardContent
            sx={{
              p: 4
            }}
          >
            <Typography variant="subtitle2">
              <Grid container spacing={0}>
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Language')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  <Text color="black">
                    <b>English (US)</b>
                  </Text>
                </Grid>
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Timezone')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  <Text color="black">
                    <b>GMT +2</b>
                  </Text>
                </Grid>
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Account status')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  <Label color="success">
                    <DoneTwoToneIcon fontSize="small" />
                    <b>
                      {loginUserData?.isActive === true
                        ? t('Active')
                        : t('InActive')}
                    </b>
                  </Label>
                </Grid>

                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Joined WorkSpace')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  <Label color="success">
                    <DoneTwoToneIcon fontSize="small" />
                    <b>{loginUserData?.workspace}</b>
                  </Label>
                </Grid>
              </Grid>
            </Typography>
          </CardContent>
        </Card>
      </Grid>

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
                {t('Email Addresses')}
              </Typography>
              <Typography variant="subtitle2">
                {t('Manage details related to your associated email addresses')}
              </Typography>
            </Box>
            {editMode ? (
              <IconButton onClick={handleSaveClick} disabled={isSaving}>
                {isSaving ? (
                  <LinearProgress color="secondary" size="small" />
                ) : (
                  <DoneTwoToneIcon />
                )}
              </IconButton>
            ) : (
              <Button
                variant="text"
                startIcon={<EditTwoToneIcon />}
                onClick={handleEditClick}
              >
                {t('Edit')}
              </Button>
            )}
          </Box>
          <Divider />
          <CardContent
            sx={{
              p: 4
            }}
          >
            <Typography variant="subtitle2">
              <Grid container spacing={0}>
                <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
                  <Box pr={3} pb={2}>
                    {t('Email ID')}:
                  </Box>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  {editMode ? (
                    <TextField
                      name="email"
                      label={t('Email')}
                      value={userData.email}
                      onChange={handleChange}
                      fullWidth
                    />
                  ) : (
                    <>
                      <Text color="black">
                        <b>{userData.email}</b>
                      </Text>
                      <Box pl={1} component="span">
                        <Label color="success">{t('Primary')}</Label>
                      </Box>
                    </>
                  )}
                </Grid>
              </Grid>
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );
}

export default EditProfileTab;
