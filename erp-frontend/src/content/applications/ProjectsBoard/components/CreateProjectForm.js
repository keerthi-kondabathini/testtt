import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Formik } from 'formik';
import * as Yup from 'yup';
import {
  styled,
  Box,
  Grid,
  TextField,
  Button,
  CircularProgress,
  useTheme
} from '@mui/material';
import 'react-quill/dist/quill.snow.css';

import { createProject, uploadFileAsync } from 'src/slices/projectSlice';
import Custom from './CustomComponent/Custom';

const StyledGridItem = styled((props) => (
  <Grid item xs={12} sm={4} md={3} {...props} />
))(({ theme }) => ({
  justifyContent: 'flex-end',
  [theme.breakpoints.up('sm')]: { textAlign: 'right' }
}));

const StyledGridItemLarge = styled((props) => (
  <Grid item xs={12} sm={8} md={9} {...props} />
))(({ theme }) => ({
  marginBottom: theme.spacing(3)
}));

const CreateProjectForm = ({ handleCreateProjectModal }) => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { employee } = useSelector((state) => state.projectReducer);

  const [members, setMembers] = useState([]);
  const [team, setTeam] = useState([]);

  useEffect(() => {
    if (employee?.data) {
      const users = employee.data.map((data) => data?.user).filter(Boolean);
      setMembers(users);
    }
  }, [employee]);

  return (
    <Formik
      initialValues={{
        title: '',
        due_date: '',
        description: '',
        tag: [],
        team: [],
        is_public: '',
        fields: []
      }}
      validationSchema={Yup.object().shape({
        title: Yup.string()
          .max(255, 'Title cannot be longer than 255 characters')
          .required('The title field is required'),
        tag: Yup.array().min(1, 'Tag is required').required('Tag is required')
      })}
      onSubmit={async (
        _values,
        { resetForm, setErrors, setStatus, setSubmitting, setFieldValue }
      ) => {
        try {
          resetForm();
          setStatus({ success: true });
          setSubmitting(false);
          if (_values?.fields.length > 0) {
            let fileArray = _values?.fields.map((file) => {
              let data = new FormData();
              data.append('file', file);
              return data;
            });
            await dispatch(uploadFileAsync(fileArray));
            setFieldValue('fields', undefined);
          }
          _values.team = team.map((data) => data.id);
          console.log(_values, 'values');
          await dispatch(createProject({ endPoint: 'project', data: _values }));
          handleCreateProjectModal();
        } catch (err) {
          console.error(err);
          setStatus({ success: false });
          setErrors({ submit: err.message });
          setSubmitting(false);
        }
      }}
    >
      {({
        errors,
        handleBlur,
        handleChange,
        handleSubmit,
        isSubmitting,
        setFieldValue,
        touched,
        values
      }) => (
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <StyledGridItem>
              <Box
                pr={3}
                sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
                alignSelf="center"
              >
                <b>{t('Project title')}:</b>
              </Box>
            </StyledGridItem>
            <StyledGridItemLarge>
              <TextField
                error={Boolean(touched.title && errors.title)}
                fullWidth
                helperText={touched.title && errors.title}
                name="title"
                placeholder={t('Project title here...')}
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.title}
                variant="outlined"
              />
            </StyledGridItemLarge>
            <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
              <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
                <b>{t('Description')}:</b>
              </Box>
            </Grid>
            <StyledGridItemLarge>
              <Custom allowDescription={true} setDescription={setFieldValue} />
            </StyledGridItemLarge>
            <StyledGridItem>
              <Box
                pr={3}
                sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
                alignSelf="center"
              >
                <b>{t('Tag')}:</b>
              </Box>
            </StyledGridItem>
            <StyledGridItemLarge>
              <Custom
                allowTag={true}
                setTag={setFieldValue}
                Tag={values.tag}
                tagError={Boolean(touched?.tag && errors.tag)}
                errorData={touched.tag && errors.tag}
              />
            </StyledGridItemLarge>
            <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
              <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
                <b>{t('Upload files')}:</b>
              </Box>
            </Grid>
            <StyledGridItemLarge>
              <Custom
                allowFile={true}
                files={values.fields}
                setFiles={setFieldValue}
              />
            </StyledGridItemLarge>
            <StyledGridItem>
              <Box
                pr={3}
                sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
                alignSelf="center"
              >
                <b>{t('Team')}:</b>
              </Box>
            </StyledGridItem>
            <StyledGridItemLarge>
              <Custom
                allowTeam={true}
                setTeam={setFieldValue}
                Team={values.team}
                members={members}
              />
            </StyledGridItemLarge>
            <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
              <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
                <b>{t('Public')}:</b>
              </Box>
            </Grid>
            <Grid item xs={12} sm={8} md={9}>
              <Custom
                allowPublic={true}
                setPublic={setFieldValue}
                IsPublic={values.is_public}
              />
            </Grid>
            <StyledGridItem>
              <Box
                pr={3}
                sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
                alignSelf="center"
              >
                <b>{t('Due Date')}:</b>
              </Box>
            </StyledGridItem>
            <StyledGridItemLarge>
              <Custom
                allowDate={true}
                setValue={setFieldValue}
                value={values.due_date}
              />
            </StyledGridItemLarge>
            <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }} />
            <StyledGridItemLarge>
              <Button
                sx={{ mr: 2 }}
                type="submit"
                startIcon={
                  isSubmitting ? <CircularProgress size="1rem" /> : null
                }
                disabled={Boolean(errors.submit) || isSubmitting}
                variant="contained"
                size="large"
              >
                {t('Create project')}
              </Button>
              <Button
                color="secondary"
                size="large"
                variant="outlined"
                onClick={handleCreateProjectModal}
              >
                {t('Cancel')}
              </Button>
            </StyledGridItemLarge>
          </Grid>
        </form>
      )}
    </Formik>
  );
};

export default CreateProjectForm;

// import React, { useState, useEffect, useRef } from 'react';
// import { useDispatch, useSelector } from 'react-redux';
// import { useTranslation } from 'react-i18next';
// import { useSnackbar } from 'notistack';
// import { useDropzone } from 'react-dropzone';
// import { Formik } from 'formik';
// import * as Yup from 'yup';
// import {
//   styled,
//   Box,
//   Grid,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   ListItem,
//   ListItemText,
//   Typography,
//   TextField,
//   Button,
//   CircularProgress,
//   Divider,
//   useTheme
// } from '@mui/material';
// import Zoom from '@mui/material/Zoom';
// import 'react-quill/dist/quill.snow.css';
// import { toast } from 'react-toastify';

// import { createProject, uploadFileAsync } from 'src/slices/projectSlice';
// import Custom from './CustomComponent/Custom';

// function CreateProject({ handleCreateProjectClose, open }) {
//   const theme = useTheme();
//   const dispatch = useDispatch();
//   const { t } = useTranslation();
//   const { employee } = useSelector((state) => state.projectReducer);

//   const [members, setMembers] = useState([]);
//   const [team, setTeam] = useState([]);

//   useEffect(() => {
//     console.log(employee, 'employees');
//     if (employee?.data) {
//       const users = employee.data.map((data) => data?.user).filter(Boolean);
//       setMembers(users);
//     }
//   }, [employee]);

//   const handleCreateProjectSuccess = () => {
//     handleCreateProjectClose();
//   };

//   const StyledGridItem = styled((props) => (
//     <Grid item xs={12} sm={4} md={3} {...props} />
//   ))(({ theme }) => ({
//     justifyContent: 'flex-end',
//     [theme.breakpoints.up('sm')]: { textAlign: 'right' }
//   }));

//   const StyledGridItemLarge = styled((props) => (
//     <Grid item xs={12} sm={8} md={9} {...props} />
//   ))(({ theme }) => ({
//     marginBottom: theme.spacing(3)
//   }));

//   return (
//     <Dialog
//       fullWidth
//       maxWidth="md"
//       open={open}
//       onClose={handleCreateProjectClose}
//     >
//       <DialogTitle sx={{ p: 3 }}>
//         <Typography variant="h4" gutterBottom>
//           {t('Create new project')}
//         </Typography>
//         <Typography variant="subtitle2">
//           {t('Use this dialog window to add a new project')}
//         </Typography>
//       </DialogTitle>
//       <Formik
//         initialValues={{
//           title: '',
//           due_date: '',
//           description: '',
//           tag: [],
//           team: [],
//           is_public: '',
//           fields: []
//         }}
//         validationSchema={Yup.object().shape({
//           title: Yup.string()
//             .max(255, 'Title cannot be longer than 255 characters')
//             .required('The title field is required'),
//           tag: Yup.array().min(1, 'Tag is required').required('Tag is required')
//         })}
//         onSubmit={async (
//           _values,
//           { resetForm, setErrors, setStatus, setSubmitting, setFieldValue }
//         ) => {
//           try {
//             resetForm();
//             setStatus({ success: true });
//             setSubmitting(false);
//             handleCreateProjectSuccess();
//             if (_values?.fields.length > 0) {
//               let fileArray = _values?.fields.map((file) => {
//                 let data = new FormData();
//                 data.append('file', file);
//                 return data;
//               });
//               console.log(fileArray, 'fileArray');
//               await dispatch(uploadFileAsync(fileArray));
//               setFieldValue('fields', undefined);
//             }
//             _values.team = team.map((data) => data.id);
//             console.log(_values, 'values');
//             await dispatch(
//               createProject({ endPoint: 'project', data: _values })
//             );
//           } catch (err) {
//             console.error(err);
//             setStatus({ success: false });
//             setErrors({ submit: err.message });
//             setSubmitting(false);
//           }
//         }}
//       >
//         {({
//           errors,
//           handleBlur,
//           handleChange,
//           handleSubmit,
//           isSubmitting,
//           setFieldValue,
//           touched,
//           values
//         }) => (
//           <form onSubmit={handleSubmit}>
//             <DialogContent dividers sx={{ p: 3 }}>
//               <Grid container spacing={0}>
//                 <StyledGridItem>
//                   <Box
//                     pr={3}
//                     sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
//                     alignSelf="center"
//                   >
//                     <b>{t('Project title')}:</b>
//                   </Box>
//                 </StyledGridItem>
//                 <StyledGridItemLarge>
//                   <TextField
//                     error={Boolean(touched.title && errors.title)}
//                     fullWidth
//                     helperText={touched.title && errors.title}
//                     name="title"
//                     placeholder={t('Project title here...')}
//                     onBlur={handleBlur}
//                     onChange={handleChange}
//                     value={values.title}
//                     variant="outlined"
//                   />
//                 </StyledGridItemLarge>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
//                     <b>{t('Description')}:</b>
//                   </Box>
//                 </Grid>
//                 <StyledGridItemLarge>
//                   <Custom
//                     allowDescription={true}
//                     setDescription={setFieldValue}
//                   />
//                 </StyledGridItemLarge>
//                 <StyledGridItem>
//                   <Box
//                     pr={3}
//                     sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
//                     alignSelf="center"
//                   >
//                     <b>{t('Tag')}:</b>
//                   </Box>
//                 </StyledGridItem>
//                 <StyledGridItemLarge>
//                   <Custom
//                     allowTag={true}
//                     setTag={setFieldValue}
//                     Tag={values.tag}
//                     tagError={Boolean(touched?.tag && errors.tag)}
//                     errorData={touched.tag && errors.tag}
//                   />
//                 </StyledGridItemLarge>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
//                     <b>{t('Upload files')}:</b>
//                   </Box>
//                 </Grid>
//                 <StyledGridItemLarge>
//                   <Custom
//                     allowFile={true}
//                     files={values.fields}
//                     setFiles={setFieldValue}
//                   />
//                 </StyledGridItemLarge>
//                 <StyledGridItem>
//                   <Box
//                     pr={3}
//                     sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
//                     alignSelf="center"
//                   >
//                     <b>{t('Team')}:</b>
//                   </Box>
//                 </StyledGridItem>
//                 <StyledGridItemLarge>
//                   <Custom
//                     allowTeam={true}
//                     setTeam={setFieldValue}
//                     Team={values.team}
//                     members={members}
//                   />
//                 </StyledGridItemLarge>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }}>
//                   <Box pr={3} sx={{ pb: { xs: 1, md: 0 } }}>
//                     <b>{t('Public')}:</b>
//                   </Box>
//                 </Grid>
//                 <Grid item xs={12} sm={8} md={9}>
//                   <Custom
//                     allowPublic={true}
//                     setPublic={setFieldValue}
//                     IsPublic={values.is_public}
//                   />
//                 </Grid>
//                 <StyledGridItem>
//                   <Box
//                     pr={3}
//                     sx={{ pt: theme.spacing(2), pb: { xs: 1, md: 0 } }}
//                     alignSelf="center"
//                   >
//                     <b>{t('Due Date')}:</b>
//                   </Box>
//                 </StyledGridItem>
//                 <StyledGridItemLarge>
//                   <Custom
//                     allowDate={true}
//                     setValue={setFieldValue}
//                     value={values.due_date}
//                   />
//                 </StyledGridItemLarge>
//                 <Grid item xs={12} sm={4} md={3} textAlign={{ sm: 'right' }} />
//                 <StyledGridItemLarge>
//                   <Button
//                     sx={{ mr: 2 }}
//                     type="submit"
//                     startIcon={
//                       isSubmitting ? <CircularProgress size="1rem" /> : null
//                     }
//                     disabled={Boolean(errors.submit) || isSubmitting}
//                     variant="contained"
//                     size="large"
//                   >
//                     {t('Create project')}
//                   </Button>
//                   <Button
//                     color="secondary"
//                     size="large"
//                     variant="outlined"
//                     onClick={handleCreateProjectClose}
//                   >
//                     {t('Cancel')}
//                   </Button>
//                 </StyledGridItemLarge>
//               </Grid>
//             </DialogContent>
//           </form>
//         )}
//       </Formik>
//     </Dialog>
//   );
// }

// export default CreateProject;
