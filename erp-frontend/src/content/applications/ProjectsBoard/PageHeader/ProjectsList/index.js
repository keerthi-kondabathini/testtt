import {
  Button,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSelectedProject, selectProjectData } from 'src/slices/projectSlice';
import AddTwoToneIcon from '@mui/icons-material/AddTwoTone';
import { useTranslation } from 'react-i18next';
import CustomTextField from 'src/components/CustomFields/CustomTextField';
import CommonModal from 'src/components/CommonModal.js';
import CreateProjectForm from '../../components/CreateProjectForm';

const ProjectList = () => {
  const { t } = useTranslation();
  const [craeteProjectMenu, setCreateProjectMenu] = useState(false);
  const dispatch = useDispatch();
  const [createProjectModal, setCreateProjectModal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { projects, selectedProject } = useSelector(selectProjectData);

  const handleSetProject = (project) => {
    dispatch(setSelectedProject(project));
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCreateProjectModal = () => {
    setCreateProjectModal(!createProjectModal);
  };

  const handleCreateProjectMenu = (event) => {
    setCreateProjectMenu((prev) => (prev ? null : event.currentTarget));
  };

  const filteredProjects = projects.filter((project) =>
    project?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  return (
    <>
      <Stack direction={'row'} alignItems={'center'}>
        {selectedProject ? (
          <Stack
            direction={'row'}
            justifyContent={'flex-start'}
            alignItems={'center'}
          >
            <Typography color={'primary'}>{selectedProject?.title}</Typography>
            <IconButton onClick={handleCreateProjectMenu}>
              {Boolean(craeteProjectMenu) ? (
                <KeyboardArrowUpIcon color="primary" />
              ) : (
                <KeyboardArrowDownIcon color="primary" />
              )}
            </IconButton>
          </Stack>
        ) : (
          <Button
            onClick={handleCreateProjectModal}
            variant="contained"
            startIcon={<AddTwoToneIcon fontSize="small" />}
          >
            {t('Create New Project')}
          </Button>
        )}

        <Menu
          anchorEl={craeteProjectMenu}
          open={Boolean(craeteProjectMenu)}
          onClose={handleCreateProjectMenu}
        >
          <MenuItem>
            <CustomTextField
              label="Search Projects"
              variant="outlined"
              value={searchTerm}
              onChange={handleSearchChange}
              size="small"
            />
          </MenuItem>
          <List>
            {filteredProjects.map(
              (project) =>
                project.title && (
                  <ListItem
                    key={project.id}
                    value={project.id}
                    sx={{ cursor: 'pointer' }}
                  >
                    <ListItemText
                      primary={project.title}
                      onClick={() => handleSetProject(project)}
                    />
                  </ListItem>
                )
            )}
          </List>
          <MenuItem>
            <Button
              onClick={handleCreateProjectModal}
              variant="contained"
              startIcon={<AddTwoToneIcon fontSize="small" />}
            >
              {t('Create New Project')}
            </Button>
          </MenuItem>
        </Menu>
      </Stack>
      <CommonModal
        open={createProjectModal}
        handleModal={handleCreateProjectModal}
        title={'Create New Project'}
        maxWidth="md"
      >
        <CreateProjectForm
          handleCreateProjectModal={handleCreateProjectModal}
        />
      </CommonModal>
    </>
  );
};

export default ProjectList;
