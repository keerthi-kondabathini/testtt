import React, { useEffect, useRef, useState } from 'react';
import 'quill/dist/quill.snow.css'; // Add css for snow theme
import { Box, ClickAwayListener, Typography, styled } from '@mui/material';
import ReactQuill from 'react-quill';
import { useTranslation } from 'react-i18next';

function Editor({ updateDescription, description, id }) {
    const [showEditor, setShowEditor] = useState(false);
    const [isHover, setIsHover] = useState(false);
    const [Description, setDescription] = useState(description)
    const RefQuill = useRef()
    const { t } = useTranslation();


    function handleEditorToggle() {
        setShowEditor(true);
    }

    function handleMouseEnter() {
        setIsHover(true);
    }

    function handleMouseLeave() {
        setIsHover(false);
        if (RefQuill?.current) {
            let value = RefQuill?.current?.getEditor()?.getText()
            if (value.length > 1) {  //Contains " " where length is 1 
                setDescription(value)
                updateDescription({ description: value })
            }
        }
    }


    let EditorWrapper = styled(Box)(
        ({ theme }) => `
        .ql-editor{
          min-height:117px;
        }
        .ql-toolbar.ql-snow {
          border-top-left-radius: ${theme.general.borderRadius};
          border-top-right-radius: ${theme.general.borderRadius};
        }
        
        .ql-container.ql-snow{
          border-bottom-left-radius:${theme.general.borderRadius};
          border-bottom-right-radius:${theme.general.borderRadius};
        }
        `
    )

    let modules = {
        toolbar: [
            [{ "list": "ordered" }, { "list": "bullet" }],
            ['bold'],
            ['italic'],
            ["link"],
            ['blockquote'],
            ['code-block'],
        ],
    }


    return (
        <>
            <ClickAwayListener onClickAway={() => setShowEditor(false)}>
                <Box
                    style={{ marginBottom: '50px' }}
                    onClick={handleEditorToggle}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    {showEditor ? <EditorWrapper>
                        <ReactQuill
                            ref={RefQuill}
                            modules={modules}
                            theme='snow'
                            value={Description}
                        />
                    </EditorWrapper> : <Box
                        style={
                            isHover
                                ? {
                                    width: '100%',
                                    height: 160,
                                    border: '1px solid black',
                                    cursor: 'pointer',
                                    borderRadius: '20px',
                                    padding: "11px 0px 0px 12px"
                                }
                                : {
                                    border: 'none',
                                    width: '100%',
                                    height: 160,
                                    cursor: 'pointer',
                                    padding: "12px 0px 0px 13px"
                                }
                        }
                    > <Typography variant='body1' style={{ color: 'grey', fontStyle: 'italic' }} >{t(("What is this task about ? "))}</Typography></Box>}
                </Box >
            </ClickAwayListener >

        </>
    )
}

export default Editor;
