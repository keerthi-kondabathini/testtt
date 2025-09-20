import { Box, IconButton, Stack, useTheme } from '@mui/material';
import React, { useState } from 'react';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ChatIcon from '@mui/icons-material/Chat';
import CustomPopover from 'src/components/CustomPopover';
import QuillEditorField from 'src/components/CustomFields/QuillEditorField';
import CustomTextField from 'src/components/CustomFields/CustomTextField';

const getColor = (actualQty, systemQty, theme) => {
  if (!actualQty && !systemQty) return null;
  return actualQty === systemQty
    ? theme.palette.success.main
    : theme.palette.warning.main;
};

const getBorderColorSx = (actualQty, systemQty, theme) => {
  if (!actualQty && !systemQty) return {};
  const color = getColor(actualQty, systemQty, theme);
  return {
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: color
      },
      '&:hover fieldset': {
        borderColor: color
      },
      '&.Mui-focused fieldset': {
        borderColor: color
      }
    }
  };
};

const isContentEmpty = (content) => {
  if (!content) return true;
  const strippedContent = content.replace(/<[^>]*>/g, '').trim();
  return strippedContent === '';
};

const FieldWithMsg = ({ product, handleProductChange }) => {
  const theme = useTheme();
  const { reason = '', actual_quantity = '', system_quantity = '' } = product;
  const [messageBox, setMessageBox] = useState(null);

  const handleMessageBox = (event) => {
    setMessageBox((prev) => (!prev ? event.currentTarget : null));
  };

  const color = getColor(actual_quantity, system_quantity, theme);

  return (
    <>
      <Stack direction="row" spacing={1} alignItems="center">
        <CustomTextField
          label="Actual"
          size="small"
          value={actual_quantity}
          sx={getBorderColorSx(actual_quantity, system_quantity, theme)}
          onChange={(event) =>
            handleProductChange(event.target.value, 'actual_quantity')
          }
          inputProps={{ type: 'number' }}
        />
        <IconButton
          onClick={handleMessageBox}
          size="small"
          sx={{ color, p: 0 }}
        >
          {isContentEmpty(reason) ? (
            <ChatBubbleOutlineOutlinedIcon fontSize="small" />
          ) : (
            <ChatIcon fontSize="small" />
          )}
        </IconButton>
      </Stack>
      <CustomPopover
        anchorEl={messageBox}
        open={Boolean(messageBox)}
        onClose={handleMessageBox}
      >
        <Box p={2}>
          <QuillEditorField
            label="Reason"
            placeholder="Any reason about the deviation in stock"
            onChange={(value) => handleProductChange(value, 'reason')}
            value={reason}
          />
        </Box>
      </CustomPopover>
    </>
  );
};

export default FieldWithMsg;
