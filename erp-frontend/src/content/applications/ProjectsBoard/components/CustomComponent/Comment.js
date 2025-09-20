import React, { useRef, useState } from 'react';
import { Box, TextField } from '@mui/material';
import ReactQuill from 'react-quill';
import { styled } from '@mui/system';
import 'react-quill/dist/quill.snow.css'; // Import Quill styles
import Owner from './Owner';

const modules = {
  toolbar: [
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['bold'],
    ['italic'],
    ['link'],
    ['blockquote'],
    ['code-block']
  ]
};

const EditorWrapper = styled(Box)`
width: 100%;
  .ql-editor {
    min-height: 117px;
  }
  .ql-toolbar.ql-snow {
    border-top-left-radius: 4px;
    border-top-right-radius: 4px;
  }
  .ql-container.ql-snow {
    border-bottom-left-radius: 4px;
    border-bottom-right-radius: 4px;
  }
`;

function Comment({ updateComment }) {
  const [isQuill, allowQuill] = useState(false);
  const commentQuill = useRef(null);

  function handleMouseLeave() {
    if (commentQuill?.current) {
      const value = commentQuill.current.getEditor().getText();
      if (value.trim().length > 1) { // Contains non-whitespace characters
        console.log(value);
        updateComment({
          $push: {
            comments: {
              comment: value
            }
          }
        });
      }
    }
  }

  return (
    <>
      <Box style={{ display: "flex", justifyContent: "flex-start", alignItems: "flex-start", width: "100%" }}>
        <Box style={{ marginTop: "2px" }}>
          <Owner />
        </Box>
        {isQuill ? (
          <EditorWrapper onMouseLeave={handleMouseLeave}>
            <ReactQuill
              ref={commentQuill}
              modules={modules}
              style={{ marginLeft: "9px" }}
              theme="snow"
              placeholder="Comments"
            />
          </EditorWrapper>
        ) : (
          <TextField
            fullWidth
            style={{ color: 'grey', fontStyle: 'italic', marginLeft: "9px" }}
            variant="outlined"
            placeholder="Add a Comment"
            onClick={() => allowQuill(true)}
          />
        )}
      </Box>
    </>
  );
}

export default Comment;
