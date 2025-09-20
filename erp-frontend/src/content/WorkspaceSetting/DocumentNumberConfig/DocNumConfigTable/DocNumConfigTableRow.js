import { IconButton, TableCell, TableRow } from '@mui/material';
import React, { useState } from 'react';
import SettingsIcon from '@mui/icons-material/Settings';
import CommonModal from 'src/components/CommonModal.js';
import DocNumConfigForm from '../DocNumConfigForm';
import {
  replaceDatePlaceholders,
  padWithLeadingZeros
} from 'src/utils/docNumConfigUtils';

const DocNumConfigTableRow = ({ docNumConfig }) => {
  const [openModal, setOpenModal] = useState(false);
  const {
    entity,
    prefix = '',
    timeframe_prefix = '',
    seq_starts = '',
    seq_length = 0
  } = docNumConfig;

  const handleModal = () => {
    setOpenModal(!openModal);
  };

  const formattedTimeframe = replaceDatePlaceholders(timeframe_prefix);
  return (
    <>
      <TableRow>
        <TableCell>{entity}</TableCell>
        <TableCell>{`${prefix}${formattedTimeframe}${padWithLeadingZeros(
          seq_starts,
          seq_length
        )}`}</TableCell>
        <TableCell>
          <IconButton color="primary" size="small" onClick={handleModal}>
            <SettingsIcon fontSize="small" />
          </IconButton>
        </TableCell>
      </TableRow>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        title={'Document Number Format'}
        maxWidth="md"
      >
        <DocNumConfigForm
          handleModal={handleModal}
          docNumConfig={docNumConfig}
        />
      </CommonModal>
    </>
  );
};

export default DocNumConfigTableRow;
