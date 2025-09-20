import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'src/store';
import { Helmet } from 'react-helmet-async';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { styled, Grid, Box } from '@mui/material';

import {
  cleanMessageLog,
  getAllEmployee,
  getAllProjects,
  selectProjectData
} from 'src/slices/projectSlice';
import { getTaskAsync, selectTaskData } from 'src/slices/taskSlice';
import { getSectionAsync, selectSectionData } from 'src/slices/sectionSlice';
import ProjectSection from './KanbanView/ProjectSection';
import CustomSkeliton from './components/CustomComponent/CustomSkeliton';

import ListView from './ListView/ListView';
import GanttComponent from './GanttView/GanttSection';
import PageHeader from './PageHeader';

const getViewComponent = (currentView, sections) => {
  switch (currentView) {
    case 'list':
      return <ListView />;
    case 'kanban':
      return <ProjectSection />;
    case 'gantt':
      return sections?.map((section) => (
        <GanttComponent key={section?.id} section={section} />
      ));

    default:
      return null;
  }
};

function ApplicationsProjectsBoard() {
  const dispatch = useDispatch();
  const { selectedProject } = useSelector(selectProjectData);
  const {
    sections,
    status: { getSection }
  } = useSelector(selectSectionData);
  const {
    status: { getTask }
  } = useSelector(selectTaskData);
  const [currentView, setCurrentView] = useState('list');

  useEffect(() => {
    dispatch(getAllProjects({ endPoint: 'project', populate: 'team' }));
    dispatch(
      getAllEmployee({
        endPoint: 'employee',
        populate: 'user department'
      })
    );
    cleanMessageLog();
  }, [dispatch]);

  useEffect(() => {
    if (selectedProject) {
      dispatch(
        getTaskAsync({
          endPoint: 'project_tasks',
          query: { project: selectedProject.id },
          sort: {order: 1}
        })
      );
      dispatch(
        getSectionAsync({
          endPoint: 'project_section',
          query: { project: selectedProject.id },
          sort: {order: 1}
        })
      );
    }
  }, [selectedProject]);

  return (
    <>
      <Helmet>
        <title>Projects Board - Applications</title>
      </Helmet>

      <PageTitleWrapper>
        <PageHeader currentView={currentView} setCurrentView={setCurrentView} />
      </PageTitleWrapper>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          {getSection && getTask ? (
            <CustomSkeliton allowSection={true} />
          ) : (
            getViewComponent(currentView, sections)
          )}
        </Grid>
      </Grid>
      {/* <TableFilters setFilteredFieldNames={setFilteredFieldNames} filteredFieldNames={filteredFieldNames} /> */}

      {/* project -> section -> tasks */}
    </>
  );
}

export default ApplicationsProjectsBoard;
