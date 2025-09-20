import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Grid,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material';
import SectionRow from './Components/SectionRow';
import { useSelector } from 'react-redux';
import { selectSectionData, updateSectionArray, updateSectionAsync } from 'src/slices/sectionSlice';
import AddSectionForm from './Components/AddSectionForm';
import SectionSkeleton from './Components/SectionSkeleton';

//icons
import AddIcon from '@mui/icons-material/Add';


//DND

import { DndContext, DragOverlay, MouseSensor, TouchSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch } from 'react-redux';
import { selectTaskData, updateTaskArray, updateTaskAsync } from 'src/slices/taskSlice';
import { selectProjectData } from 'src/slices/projectSlice';

const ListView = () => {
  const { sections } = useSelector(selectSectionData);
  const [isSectionFormOpen, setIsSectionFormOpen] = useState(false);
  const [isLoadingSection, setIsLoadingSection] = useState(false);
  const [isNewSection, setIsNewSection] = useState(null);
  const sectionsId = useMemo(() => sections.map((section) => section.id), [sections]);
  const [activeId, setActiveId] = useState(null);

  const { tasks } = useSelector(selectTaskData);
  const { selectedProject } = useSelector(selectProjectData);

  const dispatch = useDispatch();

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5
      }
    })
  );


  console.log(sections, 'Sections');
  console.log(tasks, 'Tasks');
  console.log(selectedProject, 'Project')


  const handleDragStart = (event) => {
    if (event.active.id) {
      setActiveId(event.active.id);
      return;
    }

  }

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeSectionId = active.id;
    const overSectionid = over.id;

    if (activeSectionId === overSectionid) return;

    const activeSectionIndex = sections?.findIndex((section) => section.id === activeSectionId);
    const overSectionIndex = sections?.findIndex((section) => section.id === overSectionid);

    const updatedSections = arrayMove(sections, activeSectionIndex, overSectionIndex);

    // Update the order based on the new position
    const reorderedSections = updatedSections.map((section, index) => ({
      ...section,
      order: index
    }));

    // Update the state with reordered sections
    dispatch(updateSectionArray(reorderedSections));

    const payloads = [
      {
        id: activeSectionId,
        endPoint: 'project_section',
        data: { order: overSectionIndex }
      },
      {
        id: overSectionid,
        endPoint: 'project_section',
        data: { order: activeSectionIndex }
      },
    ];

    await Promise.all(payloads.map((payload) => dispatch(updateSectionAsync(payload))));

  }

  const handleDragOver = async (event) => {
    const { active, over } = event;
  
    if (!over) return;
  
    const activeId = active.id;
    const overId = over.id;
  
    if (activeId === overId) return;
  
    const isActiveTask = active.data.current?.type === 'task';
    const isOverTask = over.data.current?.type === 'task';
    const isOverSection = over.data.current?.type === 'section';
  
    if (!isActiveTask) return;
  
    const activeTaskIndex = tasks.findIndex((task) => task.id === activeId);
    const activeTask = tasks[activeTaskIndex];
    const overTaskIndex = tasks.findIndex((task) => task.id === overId);
    const overTask = tasks[overTaskIndex];
  
    if (isOverTask) {
      if (activeTask.section === overTask.section) {
        // Reorder within the same section
        const updatedTasks = arrayMove(tasks, activeTaskIndex, overTaskIndex);
        const reorderedTasks = updatedTasks.map((task, index) => ({
          ...task,
          order: index
        }));

  
        dispatch(updateTaskArray(reorderedTasks));
  
        // Update order of both tasks in the database
        const payloads = [
          {
            id: activeId,
            endPoint: 'project_tasks',
            data: { order: overTask.order },
          },
          {
            id: overId,
            endPoint: 'project_tasks',
            data: { order: activeTask.order },
          },
        ];
        await Promise.all(payloads.map((payload) => dispatch(updateTaskAsync(payload))));
      } else {
        // Move to a different section and swap orders
        const updatedTasks = [...tasks];
        updatedTasks[activeTaskIndex] = { ...overTask, order: activeTask.order };
        updatedTasks[overTaskIndex] = { ...activeTask, section: overTask.section, order: overTask.order };
  
        dispatch(updateTaskArray(updatedTasks));
  
        // Update section and order of both tasks in the database
        const payloads = [
          {
            id: activeId,
            endPoint: 'project_tasks',
            data: { section: overTask.section, order: overTask.order },
          },
          {
            id: overId,
            endPoint: 'project_tasks',
            data: { order: activeTask.order },
          },
        ];
        await Promise.all(payloads.map((payload) => dispatch(updateTaskAsync(payload))));
      }
    } else if (isOverSection) {
      // Move to a different section but keep the order within the section
      const updatedTasks = [...tasks];
      updatedTasks[activeTaskIndex] = { ...activeTask, section: overId };
  
      dispatch(updateTaskArray(updatedTasks));
  
      // Update section in the database
      const payload = {
        id: activeId,
        endPoint: 'project_tasks',
        data: { section: overId },
      };
      await dispatch(updateTaskAsync(payload));
    }
  };
  


  return (
    <Grid container md={12}>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <Box marginX={5} marginTop={2}>
                <IconButton onClick={() => setIsSectionFormOpen(true)}>
                  <AddIcon />
                  <Typography justifyContent={'center'} alignItems={'center'}>
                    Add Section
                  </Typography>
                </IconButton>
              </Box>
            </TableRow>
            <TableRow>
              <TableCell width={'30%'}>
                <Stack justifyContent={'flex-start'} alignItems={'flex-start'}>
                  <Typography marginLeft={5}>Task Name</Typography>
                </Stack>
              </TableCell>
              <TableCell width={'15%'}>
                <Stack justifyContent={'flex-start'} alignItems={'center'}>
                  <Typography>Assignee</Typography>
                </Stack>
              </TableCell>
              <TableCell width={'15%'}>
                <Stack justifyContent={'flex-start'} alignItems={'center'}>
                  <Typography>Due Date</Typography>
                </Stack>
              </TableCell>
              <TableCell width={'10%'}>
                <Stack justifyContent={'flex-start'} alignItems={'center'}>
                  <Typography>Tags</Typography>
                </Stack>
              </TableCell>
              <TableCell width={'15%'}>
                <Stack justifyContent={'flex-start'} alignItems={'center'}>
                  <Typography>Priority</Typography>
                </Stack>
              </TableCell>
              <TableCell width={'15%'}>
                <Stack justifyContent={'flex-start'} alignItems={'center'}>
                  <Typography>Task Type</Typography>
                </Stack>
              </TableCell>
            </TableRow>
          </TableHead>
          <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd} onDragOver={handleDragOver} sensors={sensors}>
            <TableBody>
              {isLoadingSection && <SectionSkeleton />}

              {isSectionFormOpen && <AddSectionForm
                closeForm={() => setIsSectionFormOpen(false)}
                setIsLoadingSection={setIsLoadingSection}
                setIsNewSection={setIsNewSection} />}


              <SortableContext items={sectionsId} strategy={verticalListSortingStrategy}>
                {sections?.map((section) => {
                  return <SectionRow
                    section={section}
                    key={section.id}
                    isNewSection={isNewSection && isNewSection.id === section.id}
                  />;
                })}
              </SortableContext>
            </TableBody>

            {createPortal(<DragOverlay>
              {
                activeId && <Grid item>
                  <Card>
                    <CardContent>
                      <Typography variant="h6">
                        {sections.find((section) => section.id === activeId)?.name ||
                          tasks.find((task) => task.id === activeId)?.name || 'No card name'}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              }

            </DragOverlay>, document.body)}
          </DndContext>
        </Table>
      </TableContainer>
    </Grid>
  );
};

export default ListView;
