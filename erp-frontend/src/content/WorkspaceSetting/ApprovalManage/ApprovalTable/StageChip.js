import { Chip, Tooltip } from '@mui/material';
import React, { useState } from 'react';
import ClearIcon from '@mui/icons-material/Clear';
import { toast } from 'react-toastify';

const StageChip = ({
  stage,
  stageIdx,
  remove,
  activeStage,
  handleActiveStage
}) => {
  return (
    <>
      <Chip
        sx={{ borderRadius: 0.5 }}
        color="primary"
        variant={activeStage === stage ? 'contained' : 'outlined'}
        label={`Stage ${stage}`}
        onClick={() => handleActiveStage({ stage, stageIdx })}
        // onDelete={() => remove(stageIdx)}
        // deleteIcon={
        //   <Tooltip title="Remove Stage">
        //     <ClearIcon sx={{ fontSize: 14, color: 'inherit' }} />
        //   </Tooltip>
        // }
      />
    </>
  );
};

export default StageChip;
