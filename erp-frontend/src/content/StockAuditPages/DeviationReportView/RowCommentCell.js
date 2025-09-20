import { Box, IconButton, useTheme } from '@mui/material';
import React, { useCallback, useEffect, useRef } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import QuillEditorField from 'src/components/CustomFields/QuillEditorField';
import { useState } from 'react';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ChatIcon from '@mui/icons-material/Chat';
import { requestApi } from 'src/mocks/request';

const getColor = (actualQty, systemQty, theme) => {
  return actualQty === systemQty
    ? theme.palette.success.main
    : theme.palette.warning.main;
};

const isContentEmpty = (content) => {
  if (!content) return true;
  const strippedContent = content.replace(/<[^>]*>/g, '').trim();
  return strippedContent === '';
};

const RowCommentCell = ({ item, data, setData, index }) => {
  const theme = useTheme();
  const { comments, id: auditId, system_quantity, actual_quantity } = item;
  const isInitialRender = useRef(true);
  const [reason, setReason] = useState(comments);
  const [messageBox, setMessageBox] = useState(null);
  const color = getColor(actual_quantity, system_quantity, theme);
  const handleMessageBox = (event) => {
    setMessageBox((prev) => (!prev ? event.currentTarget : null));
  };
  let handleCommentUpdate = useCallback(async () => {
    if (isInitialRender.current) {
      return (isInitialRender.current = false);
    }
    await requestApi.updateData({
      endPoint: 'audit_record',
      data: {
        comments: reason
      },
      id: auditId
    });
    // Create a new array with updated data at the specific index
    const updatedData = [...data];
    updatedData[index] = {
      ...updatedData[index],
      comments: reason
    };

    // Update the data state with the modified array
    setData(updatedData);
  }, [reason]);
  useEffect(() => {
    let clearTime = setTimeout(() => {
      handleCommentUpdate();
    }, 500);
    return () => {
      clearTimeout(clearTime);
    };
  }, [handleCommentUpdate]);
  return (
    <>
      <IconButton onClick={handleMessageBox} size="small" sx={{ color, p: 0 }}>
        {isContentEmpty(reason) ? (
          <ChatBubbleOutlineOutlinedIcon fontSize="small" />
        ) : (
          <ChatIcon fontSize="small" />
        )}
      </IconButton>
      <CustomPopover
        anchorEl={messageBox}
        open={Boolean(messageBox)}
        onClose={handleMessageBox}
      >
        <Box p={2}>
          <QuillEditorField
            label="Reason"
            placeholder="Any reason about the deviation in stock"
            onChange={(value) => setReason(value)}
            value={reason}
          />
        </Box>
      </CustomPopover>
    </>
  );
};

export default RowCommentCell;
