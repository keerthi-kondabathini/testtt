import { Helmet } from 'react-helmet-async';
import PageHeader from './PageHeader';
import Footer from 'src/components/Footer';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { useParams } from 'react-router';
import { useEffect, useRef, useState } from "react"
import { Avatar, Box, Button, Dialog, DialogContent, DialogTitle, Divider, FormControl, Grid, IconButton, Input, InputLabel, MenuItem, Select, TextField, Typography, styled } from '@mui/material';
import EmployeList from "./components/EmployeList";
import Platform from "./components/Platform";
import { useDispatch } from 'react-redux';
import { cleanMessageLog, getAllDepartement, getAllEmployee, getAllNewHires } from 'src/slices/hrSlice';
import AddEmploye from './components/AddEmploye';
import { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import ReactQuill from 'react-quill'; // Import ReactQuill component
import 'react-quill/dist/quill.snow.css'; // Import Quill's Snow theme CSS
import CloudUploadTwoToneIcon from '@mui/icons-material/CloudUploadTwoTone';



function ApplicationsHrBoard() {
  let dispatch = useDispatch()
  let { id } = useParams()
  const { t } = useTranslation();
  let myElementRef = useRef()



  useEffect(() => {
    dispatch(getAllEmployee({
      options: {
        "populate": "user department",
        isCountOnly: true,
      }
    }));
    dispatch(getAllDepartement({
      isCountOnly: true,
    }));
    dispatch(getAllNewHires({
      query: { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } },
      isCountOnly: true,
    }))
    cleanMessageLog()
  }, [id])

  let modules = {
    toolbar: [
      [{ "list": "ordered" }, { "list": "bullet" }],
      ['bold'],
      ['italic'],
      ["link"],
      ['blockquote'],
      ['code-block'],
    ],
  }

  let EditorWrapper = styled(Box)(
    ({ theme }) => `
    .ql-editor{
      min-height:100px;
    }
    .ql-toolbar.ql-snow {
      border-top-left-radius: ${theme.general.borderRadius};
      border-top-right-radius: ${theme.general.borderRadius};
    }
    
    .ql-container.ql-snow{
      border-bottom-left-radius:${theme.general.borderRadius};
      border-bottom-right-radius:${theme.general.borderRadius};
    }
    `
  )

  const AvatarWrapper = styled(Box)(
    ({ theme }) => `
  
      position: relative;
  
      .MuiAvatar-root {
        width: ${theme.spacing(16)};
        height: ${theme.spacing(16)};
      }
  `
  );
  const ButtonUploadWrapper = styled(Box)(
    ({ theme }) => `
      position: absolute;
      width: ${theme.spacing(6)};
      height: ${theme.spacing(6)};
      bottom: -${theme.spacing(2)};
      right: -${theme.spacing(2)};
  
      .MuiIconButton-root {
        border-radius: 100%;
        background: ${theme.colors.primary.main};
        color: ${theme.palette.primary.contrastText};
        box-shadow: ${theme.colors.shadows.primary};
        width: ${theme.spacing(6)};
        height: ${theme.spacing(6)};
        padding: 0;
    
        &:hover {
          background: ${theme.colors.primary.dark};
        }
      }
  `
  );

  const StyledBox = styled(Box)(
    ({ theme }) => `
      border-radius: ${theme.general.borderRadius};
      display: flex;
      justify-content: center;
      align-items: center;
      padding: ${theme.spacing(2)}px;
      height: 130px;
      border: 1px solid ${theme.colors.alpha.black[30]};
    `
  );

  return (
    <>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>

      <Grid
        sx={{
          px: 4
        }}
        container
        direction="column"
        // justifyContent="center"
        // alignItems="stretch"
        spacing={4}
      >
        <Grid item xs={12} md={7}>
          <Platform />
        </Grid>
        <Grid item xs={12} md={5}>
          <EmployeList />
        </Grid>
        <Grid item xs={12} md={7}>
          <AddEmploye />
        </Grid>
      </Grid>

      {/* Holidays */}
      {/* <Dialog open={true} >
        <DialogTitle sx={{ p: 3 }}>
          <Typography>{t("Add Holidays")}</Typography>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12}>
              <TextField fullWidth label={t("Name")} />
            </Grid>

            <Grid item xs={12} md={12} >
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Applicable For</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  // value={ptoLeave}
                  label="Applicable For"
                // onChange={handlePtoChange}
                >
                  <MenuItem value="Catogery1">Catogery1</MenuItem>
                  <MenuItem value="Catogery2">Catogery2</MenuItem>
                  <MenuItem value="Catogery3">Catogery3</MenuItem>
                  <MenuItem value="Catogery4">Catogery4</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={12}>
              <Grid item xs={12} md={12}>
                <EditorWrapper>
                  <ReactQuill
                    ref={myElementRef}
                    modules={modules}
                    placeholder="Description"
                    theme="snow"
                  />
                </EditorWrapper>

              </Grid>

            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Date</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  // value={ptoLeave}
                  label="Date"
                // onChange={handlePtoChange}
                >
                  <MenuItem value="Catogery1">Catogery1</MenuItem>
                  <MenuItem value="Catogery2">Catogery2</MenuItem>
                  <MenuItem value="Catogery3">Catogery3</MenuItem>
                  <MenuItem value="Catogery4">Catogery4</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6} >
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Number of days</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  // value={ptoLeave}
                  label="Number of days"
                // onChange={handlePtoChange}
                >
                  <MenuItem value="Catogery1">Catogery1</MenuItem>
                  <MenuItem value="Catogery2">Catogery2</MenuItem>
                  <MenuItem value="Catogery3">Catogery3</MenuItem>
                  <MenuItem value="Catogery4">Catogery4</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item>
              <Box style={{ display: "flex" }}>
                <Button variant='contained' style={{ marginRight: "7px" }}>{t("Save")}</Button>
                <Button variant="text">{t("Cancel")}</Button>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
      </Dialog> */}

      {/* Announcements */}
      {/* <Dialog open={true} >
        <DialogTitle sx={{ p: 3 }}>
          <Typography>{t("Add New Announcement")}</Typography>
        </DialogTitle>

        <DialogContent dividers sx={{ p: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={12}>
              <TextField fullWidth label={t("Text")} />
            </Grid>
            <Grid item xs={12} md={12}>
              <Grid item xs={12} md={12}>
                <EditorWrapper>
                  <ReactQuill
                    ref={myElementRef}
                    modules={modules}
                    placeholder="Add announcements..."
                    theme="snow"
                  />
                </EditorWrapper>

              </Grid>

            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Catogery</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  // value={ptoLeave}
                  label="Catogery"
                // onChange={handlePtoChange}
                >
                  <MenuItem value="Catogery1">Catogery1</MenuItem>
                  <MenuItem value="Catogery2">Catogery2</MenuItem>
                  <MenuItem value="Catogery3">Catogery3</MenuItem>
                  <MenuItem value="Catogery4">Catogery4</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6} >
              <FormControl fullWidth>
                <InputLabel id="demo-simple-select-label">Catogery</InputLabel>
                <Select
                  labelId="demo-simple-select-label"
                  id="demo-simple-select"
                  // value={ptoLeave}
                  label="Catogery"
                // onChange={handlePtoChange}
                >
                  <MenuItem value="Catogery1">Catogery1</MenuItem>
                  <MenuItem value="Catogery2">Catogery2</MenuItem>
                  <MenuItem value="Catogery3">Catogery3</MenuItem>
                  <MenuItem value="Catogery4">Catogery4</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={8} md={8}>
              <StyledBox>
                <AvatarWrapper>
                  <ButtonUploadWrapper>
                    <Input
                      accept="image/*"
                      id="icon-button-file"
                      name="icon-button-file"
                      type="file"
                    />
                    <label htmlFor="icon-button-file">
                      <IconButton component="span" color="primary">
                        <CloudUploadTwoToneIcon />
                      </IconButton>
                    </label>
                  </ButtonUploadWrapper>
                </AvatarWrapper>
              </StyledBox>
            </Grid>
            <Grid item xs={4} md={4}>
              <Box style={{ display: 'flex', height: '130px' }}>
                <Button variant='contained' style={{ alignSelf: 'flex-end' }}>{t("Submit")}</Button>
              </Box>
            </Grid>

          </Grid>
        </DialogContent>
      </Dialog> */}






      <Footer />
    </>
  );
}

export default ApplicationsHrBoard;
