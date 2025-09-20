import React, { useState } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import SettingsIcon from '@mui/icons-material/Settings';
import { Avatar, Chip, IconButton, Stack, Tooltip } from '@mui/material';
import CommonModal from 'src/components/CommonModal.js';
import DepartmentForm from './DepartmentForm';

const DepartTableRow = ({ department }) => {
  const [openModal, setOpenModal] = useState(false);
  const handleModal = () => {
    setOpenModal(!openModal);
  };

  return (
    <>
      <TableRow>
        <TableCell>{department.name}</TableCell>
        <TableCell>
          <Stack direction={'row'} gap={1} flexWrap={'wrap'}>
            {!department?.modules?.length && 'No module selected'}
            {department?.modules?.map((module) => (
              <ChipComponent key={module?.id} module={module} />
            ))}
          </Stack>
        </TableCell>
        <TableCell sx={{ textAlign: 'center' }}>
          <Tooltip title={'Edit Department'} placement="left">
            <IconButton onClick={handleModal}>
              <SettingsIcon color="primary" fontSize="small" />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        title={'Update Department'}
        maxWidth={'md'}
      >
        <DepartmentForm
          currentDepartment={department}
          handleModal={handleModal}
        />
      </CommonModal>
    </>
  );
};

export default DepartTableRow;

const ChipComponent = ({ module }) => {
  return (
    <Chip
      sx={{
        borderRadius: 0.5,
        '.MuiChip-avatar': {
          width: 20,
          height: 20
        }
      }}
      avatar={
        <Avatar
          src={module?.icon}
          sx={{
            p: 0.3,
            '& .MuiAvatar-img': {
              objectFit: 'contain'
            }
          }}
        />
      }
      label={module.name}
    />
  );
};
