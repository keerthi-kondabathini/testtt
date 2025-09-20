import { Box, IconButton } from '@mui/material';
import React, { useCallback, useEffect, useRef } from 'react';
import CustomPopover from 'src/components/CustomPopover';
import QuillEditorField from 'src/components/CustomFields/QuillEditorField';
import { useState } from 'react';
import ChatBubbleOutlineOutlinedIcon from '@mui/icons-material/ChatBubbleOutlineOutlined';
import ChatIcon from '@mui/icons-material/Chat';
import { requestApi } from 'src/mocks/request';
const isContentEmpty = (content) => {
  if (!content) return true;
  const strippedContent = content.replace(/<[^>]*>/g, '').trim();
  return strippedContent === '';
};

const ReviewRowComment = ({ auditId, comment }) => {
  const isInitialRender = useRef(true);
  const [reason, setReason] = useState(comment);
  const [messageBox, setMessageBox] = useState(null);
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
      <IconButton onClick={handleMessageBox} size="small" color={'primary'}>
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

export default ReviewRowComment;
