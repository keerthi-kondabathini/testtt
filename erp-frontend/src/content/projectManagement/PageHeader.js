// import { Typography, Button, Grid } from '@mui/material';
// import { useTranslation } from 'react-i18next';
// import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
// import { useEffect, useState } from 'react'
// import Avatar from '@mui/material/Avatar';
// import AvatarGroup from '@mui/material/AvatarGroup';
// import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
// import FormGroup from '@mui/material/FormGroup';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Switch from '@mui/material/Switch';
// import { useDispatch } from 'react-redux';
// import { cleanMessageLog, createProject } from 'src/slices/projectSlice';
// import { useSelector } from 'react-redux';
// import PickerWithButtonField from './components/Date';



// function PageHeader({ selectedProject }) {
//   let dispatch = useDispatch()
//   const { t } = useTranslation();

//   function handleCreateProject() {
//     // dispatch(createProject(
//     //   {
//     //     "workspace": "65e305d67691de1fd17a284c",
//     //     "name": "DigetalMarketing",
//     //     "description": "connect"
//     //   }
//     // ))
//   }
//   return (
//     <Grid container justifyContent="space-between" alignItems="center">
//       <Grid item>
//         <Typography variant="h3" component="h3" gutterBottom>
//           {t(selectedProject.name)}
//           <FormControlLabel style={{ marginLeft: "20px" }} control={<Switch defaultChecked />} label={
//             <Typography variant="h4" style={{ fontSize: "18px" }}>
//               Public
//             </Typography>
//           } />
//         </Typography>
//         <Typography variant="subtitle2">
//           {t(selectedProject.description)}
//         </Typography>
//       </Grid>
//       <Grid item>
//         <Button
//           sx={{
//             mt: { xs: 2, md: 0 }
//           }}
//           variant="contained"
//           startIcon={<SupervisorAccountIcon />}
//           // onClick={handleCreateProject}
//         >

//           {t("Share")}
//         </Button>
//       </Grid>
//     </Grid>
    
//   );
// }

// export default PageHeader;
