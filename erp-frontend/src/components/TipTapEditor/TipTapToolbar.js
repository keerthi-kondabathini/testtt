/* eslint-disable react/prop-types */
import {
  Menu,
  MenuItem,
  Button as MuiButton,
  ButtonGroup as MuiButtonGroup,
  Stack,
  styled,
  Tooltip,
  useTheme
} from '@mui/material';
import { MuiColorInput } from 'mui-color-input';
import { useEffect, useState } from 'react';
import { LuHighlighter } from 'react-icons/lu';

import {
  RiAlignCenter,
  RiAlignJustify,
  RiAlignLeft,
  RiAlignRight,
  RiArrowGoBackFill,
  RiArrowGoForwardFill,
  RiBold,
  RiDeleteColumn,
  RiDeleteRow,
  RiFormatClear,
  RiH1,
  RiH2,
  RiH3,
  RiH4,
  RiH5,
  RiH6,
  RiImageAddFill,
  RiInsertColumnLeft,
  RiInsertColumnRight,
  RiInsertRowBottom,
  RiInsertRowTop,
  RiItalic,
  RiListOrdered,
  RiListUnordered,
  RiParagraph,
  RiQuoteText,
  RiSeparator,
  RiStrikethrough,
  RiSubscript,
  RiSuperscript,
  RiTable2,
  RiTextWrap,
  RiUnderline
} from '@remixicon/react';

const ButtonGroup = styled(MuiButtonGroup)(({ theme }) => ({
  borderRadius: '4px !important'
}));

const Button = styled(MuiButton)(({ theme }) => ({
  whiteSpace: 'nowrap',
  padding: '4px 10px'
}));

const TypographyMenu = ({ editor, typographyButton }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button onClick={handleClick}>{typographyButton}</Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            padding: 0
          },
          '& .MuiList-root': {
            padding: 0.5
          }
        }}
      >
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 1 }).run()
          }
        >
          <RiH1 size={14} />
        </MenuItem>
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          <RiH2 size={14} />
        </MenuItem>
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          <RiH3 size={14} />
        </MenuItem>
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 4 }).run()
          }
        >
          <RiH4 size={14} />
        </MenuItem>
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 5 }).run()
          }
        >
          <RiH5 size={14} />
        </MenuItem>
        <MenuItem
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 6 }).run()
          }
        >
          <RiH6 size={14} />
        </MenuItem>
        <MenuItem onClick={() => editor.chain().focus().setParagraph().run()}>
          <RiParagraph size={14} />
        </MenuItem>
      </Menu>
    </>
  );
};

const AlignmentMenu = ({ editor, alignTitle }) => {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <Button onClick={handleClick}>{alignTitle}</Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        sx={{
          '& .MuiPaper-root': {
            padding: 0
          },
          '& .MuiList-root': {
            padding: 0.5
          }
        }}
      >
        <MenuItem
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}
        >
          <RiAlignLeft size={14} />
        </MenuItem>
        <MenuItem
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={
            editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''
          }
        >
          <RiAlignCenter size={14} />
        </MenuItem>
        <MenuItem
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}
        >
          <RiAlignRight size={14} />
        </MenuItem>
        <MenuItem
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={
            editor.isActive({ textAlign: 'justify' }) ? 'is-active' : ''
          }
        >
          <RiAlignJustify size={14} />
        </MenuItem>
      </Menu>
    </>
  );
};

const TipTapToolbar = ({ editor }) => {
  const theme = useTheme();
  const [color, setColor] = useState('#faf594');
  const [typographyButton, setTypographyButton] = useState('Text');
  const [alignTitle, setAlignTitle] = useState('Align');

  const updateButtonTitle = () => {
    if (editor.isActive('heading', { level: 1 })) {
      setTypographyButton(<RiH1 size={14} />);
    } else if (editor.isActive('heading', { level: 2 })) {
      setTypographyButton(<RiH2 size={14} />);
    } else if (editor.isActive('heading', { level: 3 })) {
      setTypographyButton(<RiH3 size={14} />);
    } else if (editor.isActive('heading', { level: 4 })) {
      setTypographyButton(<RiH4 size={14} />);
    } else if (editor.isActive('heading', { level: 5 })) {
      setTypographyButton(<RiH5 size={14} />);
    } else if (editor.isActive('heading', { level: 6 })) {
      setTypographyButton(<RiH6 size={14} />);
    } else if (editor.isActive('paragraph')) {
      setTypographyButton(<RiParagraph size={14} />);
    } else {
      setTypographyButton('Text');
    }
  };

  const updateAlignTitle = () => {
    if (editor.isActive({ textAlign: 'left' })) {
      setAlignTitle(<RiAlignLeft size={14} />);
    } else if (editor.isActive({ textAlign: 'center' })) {
      setAlignTitle(<RiAlignCenter size={14} />);
    } else if (editor.isActive({ textAlign: 'right' })) {
      setAlignTitle(<RiAlignRight size={14} />);
    } else if (editor.isActive({ textAlign: 'justify' })) {
      setAlignTitle(<RiAlignJustify size={14} />);
    } else {
      setAlignTitle('Align');
    }
  };

  useEffect(() => {
    if (!editor) return;

    // Update the button title when the editor's selection changes
    const updateOnSelectionChange = () => {
      updateButtonTitle();
      updateAlignTitle();
    };

    editor.on('selectionUpdate', updateOnSelectionChange);

    // Cleanup event listener
    return () => {
      editor.off('selectionUpdate', updateOnSelectionChange);
    };
  }, [editor]);

  const addImage = () => {
    const url = window.prompt('URL');

    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  if (!editor) {
    return null;
  }

  return (
    <Stack direction="row" gap={1}>
      <ButtonGroup size="small" color="secondary">
        <Tooltip title="Undo" arrow>
          <Button
            onClick={() => editor.chain().focus().undo().run()}
            // disabled={!editor.can().chain().focus().undo().run()}
          >
            <RiArrowGoBackFill size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Redo" arrow>
          <Button
            onClick={() => editor.chain().focus().redo().run()}
            // disabled={!editor.can().chain().focus().redo().run()}
          >
            <RiArrowGoForwardFill size={14} />
          </Button>
        </Tooltip>
      </ButtonGroup>
      <ButtonGroup size="small" color="secondary">
        <TypographyMenu editor={editor} typographyButton={typographyButton} />
        <Tooltip title="Bold" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleBold().run()}
            disabled={!editor.can().chain().focus().toggleBold().run()}
            className={editor.isActive('bold') ? 'is-active' : ''}
          >
            <RiBold size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Italic" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            disabled={!editor.can().chain().focus().toggleItalic().run()}
            className={editor.isActive('italic') ? 'is-active' : ''}
          >
            <RiItalic size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Underline" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            disabled={!editor.can().chain().focus().toggleUnderline().run()}
            className={editor.isActive('underline') ? 'is-active' : ''}
          >
            <RiUnderline size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Strike" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            disabled={!editor.can().chain().focus().toggleStrike().run()}
            className={editor.isActive('strike') ? 'is-active' : ''}
          >
            <RiStrikethrough size={14} />
          </Button>
        </Tooltip>
        <AlignmentMenu editor={editor} alignTitle={alignTitle} />
      </ButtonGroup>
      <ButtonGroup size="small" color="secondary">
        <Tooltip title="Highlight" arrow>
          <Button
            onClick={() =>
              editor.chain().focus().toggleHighlight({ color }).run()
            }
          >
            <LuHighlighter />
          </Button>
        </Tooltip>
        <Button>
          <MuiColorInput
            value={color}
            format="hex"
            onChange={(color) => {
              setColor(color);
            }}
            variant="standard"
            InputProps={{
              disableUnderline: true,
              size: 'small',
              sx: {
                fontSize: '12px'
              }
            }}
            sx={{ display: 'inline-block', width: '100px', fontSize: '12px' }}
          />
        </Button>
      </ButtonGroup>

      <ButtonGroup size="small" color="secondary">
        <Tooltip title="Subscript" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleSubscript().run()}
            className={editor.isActive('subscript') ? 'is-active' : ''}
          >
            <RiSubscript size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Superscript" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleSuperscript().run()}
            className={editor.isActive('superscript') ? 'is-active' : ''}
          >
            <RiSuperscript size={14} />
          </Button>
        </Tooltip>
      </ButtonGroup>

      <ButtonGroup size="small" color="secondary">
        <Button onClick={() => editor.chain().focus().clearNodes().run()}>
          <RiFormatClear size={14} />
        </Button>
        <Tooltip title="Bullet List" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={editor.isActive('bulletList') ? 'is-active' : ''}
          >
            <RiListUnordered size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Ordered List" arrow>
          <Button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={editor.isActive('orderedList') ? 'is-active' : ''}
          >
            <RiListOrdered size={14} />
          </Button>
        </Tooltip>
        <Button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={editor.isActive('blockquote') ? 'is-active' : ''}
        >
          <RiQuoteText size={14} />
        </Button>
        <Button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
        >
          <RiSeparator size={14} />
        </Button>
        <Button onClick={() => editor.chain().focus().setHardBreak().run()}>
          <RiTextWrap size={14} />
        </Button>
      </ButtonGroup>
      <ButtonGroup size="small" color="secondary">
        <Tooltip title="Image" arrow>
          <Button onClick={addImage}>
            <RiImageAddFill size={14} />
          </Button>
        </Tooltip>
      </ButtonGroup>
      <ButtonGroup size="small" color="secondary">
        <Tooltip title="Insert Table" arrow>
          <Button
            onClick={() =>
              editor
                .chain()
                .focus()
                .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
                .run()
            }
          >
            <RiTable2 size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Add Column Before" arrow>
          <Button
            onClick={() => editor.chain().focus().addColumnBefore().run()}
          >
            <RiInsertColumnLeft size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Add Column After" arrow>
          <Button onClick={() => editor.chain().focus().addColumnAfter().run()}>
            <RiInsertColumnRight size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Delete Column" arrow>
          <Button onClick={() => editor.chain().focus().deleteColumn().run()}>
            <RiDeleteColumn size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Add Row Above" arrow>
          <Button onClick={() => editor.chain().focus().addRowBefore().run()}>
            <RiInsertRowTop size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Add Row Below" arrow>
          <Button onClick={() => editor.chain().focus().addRowAfter().run()}>
            <RiInsertRowBottom size={14} />
          </Button>
        </Tooltip>
        <Tooltip title="Delete Row" arrow>
          <Button onClick={() => editor.chain().focus().deleteRow().run()}>
            <RiDeleteRow size={14} />
          </Button>
        </Tooltip>
      </ButtonGroup>
    </Stack>
  );
};

export default TipTapToolbar;
