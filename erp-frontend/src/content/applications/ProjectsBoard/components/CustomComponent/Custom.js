import React from 'react'
import { useState, useEffect, useRef } from 'react';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
  styled,
  Divider,
  Alert,
  Chip,
  Box,
  ListItem,
  List,
  Typography,
  TextField,
  Avatar,
  Autocomplete,
  FormControlLabel,
  Switch,
  ListItemText
} from '@mui/material';
import DatePicker from '@mui/lab/DatePicker';
import { useDropzone } from 'react-dropzone';
import { useSnackbar } from 'notistack';
import CloudUploadTwoToneIcon from '@mui/icons-material/CloudUploadTwoTone';
import CloseTwoToneIcon from '@mui/icons-material/CloseTwoTone';
import CheckTwoToneIcon from '@mui/icons-material/CheckTwoTone';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { uploadFile } from 'src/slices/projectSlice';


//Tag
const projectTags = [
  { title: 'Development' },
  { title: 'Design Project' },
  { title: 'Marketing Research' },
  { title: 'Software' }
];

//File theme
const BoxUploadWrapper = styled(Box)(
  ({ theme }) => `
    border-radius: ${theme.general.borderRadius};
    padding: ${theme.spacing(3)};
    background: ${theme.colors.alpha.black[5]};
    border: 1px dashed ${theme.colors.alpha.black[30]};
    outline: none;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    transition: ${theme.transitions.create(['border', 'background'])};

    &:hover {
      background: ${theme.colors.alpha.white[100]};
      border-color: ${theme.colors.primary.main};
    }
`
)

const AvatarWrapper = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.primary.lighter};
    color: ${theme.colors.primary.main};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.success.light};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

const AvatarDanger = styled(Avatar)(
  ({ theme }) => `
    background: ${theme.colors.error.light};
    width: ${theme.spacing(7)};
    height: ${theme.spacing(7)};
`
);

//React Quill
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

function Custom({
  allowTag, setTag, Tag, tagError, errorData,
  allowFile, setFiles, files,
  allowTeam, members, setTeam, Team,
  allowPublic, setPublic, IsPublic,
  allowDate, setValue, value,
  allowDescription, setDescription
}) {
  const { t } = useTranslation();
  let projectRef = useRef()
  const { isDragActive, isDragAccept, isDragReject, getRootProps, getInputProps } = useDropzone({
    accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg'] },
    onDrop: (acceptedFiles) => {
      setFiles("fields", [
        ...files,
        ...acceptedFiles.map(file => ({
          name: file.name,
          size: file.size,
        }))
      ]);
    }

  });
  if (allowTag) {
    return (
      <Autocomplete
        multiple
        options={projectTags.map((option) => option.title)}
        value={Tag}
        freeSolo
        onChange={(event, newValue) => {
          setTag('tag', newValue);
        }}
        renderTags={(value, getTagProps) =>
          value?.map((option, index) => (
            <Chip variant="outlined" label={option} {...getTagProps({ index })} />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            helperText={errorData}
            variant="outlined"
            error={tagError}
            label="Select Tag"
            placeholder="Favorites"
          />
        )}
      />
    );
  }

  if (allowTeam) {
    console.log(members, "members")
    return (
      <Autocomplete
        multiple
        sx={{
          m: 0
        }}
        limitTags={2}
        freeSolo
        getOptionLabel={(option) => option.fullname}
        options={members}
        value={Team}
        onChange={(event, value) => {
          setTeam(value)
        }}

        renderOption={(props, option) => (
          <li {...props}>
            <Avatar
              sx={{
                mr: 1
              }}
            >{option?.fullname.charAt(0)}</Avatar>
            {option.fullname}
          </li>
        )}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="outlined"
            fullWidth
            InputLabelProps={{
              shrink: true
            }}
            placeholder={t('Select project members...')}
          />
        )}
        renderTags={(members, getTagProps) =>
          members.map((ev, index) => (
            <Chip
              key={ev.id}
              label={ev.name}
              {...getTagProps({ index })}
              avatar={<Avatar src={ev.avatar} />}
            />
          ))
        }
      />

    )
  }

  if (allowFile) {
    return (
      <>
        <BoxUploadWrapper {...getRootProps()}>
          <input {...getInputProps()} multiple />
          {isDragAccept && (
            <>
              <AvatarSuccess variant="rounded">
                <CheckTwoToneIcon />
              </AvatarSuccess>
              <Typography sx={{ mt: 2 }}>
                {t('Drop the files to start uploading')}
              </Typography>
            </>
          )}
          {isDragReject && (
            <>
              <AvatarDanger variant="rounded">
                <CloseTwoToneIcon />
              </AvatarDanger>
              <Typography sx={{ mt: 2 }}>
                {t('You cannot upload these file types')}
              </Typography>
            </>
          )}
          {!isDragActive && (
            <>
              <AvatarWrapper variant="rounded">
                <CloudUploadTwoToneIcon />
              </AvatarWrapper>
              <Typography sx={{ mt: 2 }}>
                {t('Drag & drop files here')}
              </Typography>
            </>
          )}
        </BoxUploadWrapper>

        {files.length > 0 && (
          <>
            <Alert sx={{ py: 0, mt: 2 }} severity="success">
              {t('You have uploaded')} <b>{files.length}</b> {t('files')}!
            </Alert>
            <Divider sx={{ mt: 2 }} />
            <List disablePadding component="div">
              {files.map((file, index) => (
                <>
                  <ListItem key={index}>
                    <ListItemText primary={file.name} secondary={`${file.size} bytes`} />
                  </ListItem>
                </>
              ))}
            </List>
          </>
        )}
      </>
    )
  }


  if (allowPublic) {
    return (
      <>
        <FormControlLabel style={{ marginLeft: "20px" }}
          control={<Switch checked={IsPublic} error="true"
            onChange={(event) => setPublic("is_public", event?.target?.checked)} />} />
      </>
    )
  }

  if (allowDate) {
    return (
      <DatePicker
        value={value}
        onChange={(newValue) => {
          setValue("due_date", newValue)
        }}
        renderInput={(params) => (
          <TextField
            placeholder={t('Select due date...')}
            {...params}
          />
        )}
      />
    )
  }

  if (allowDescription) {
    const handleDescription = () => {
      if (projectRef?.current) {
        setDescription("description", projectRef?.current?.getEditor()?.getText())
      }
    }
    return (
      <Box onMouseLeave={handleDescription}>
        <EditorWrapper>
          <ReactQuill
            modules={modules}
            ref={projectRef}
            placeholder="Description"
            theme="snow"
          />
        </EditorWrapper>

      </Box>
    )
  }

}

export default Custom