import { Box, IconButton, styled, useTheme } from '@mui/material';
import { useEffect, useState } from 'react';

import { EditorContent, useEditor } from '@tiptap/react';
import FileHandler from '@tiptap-pro/extension-file-handler';
import { Color } from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Image from '@tiptap/extension-image';
import ListItem from '@tiptap/extension-list-item';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import Table from '@tiptap/extension-table';
import TableCell from '@tiptap/extension-table-cell';
import TableHeader from '@tiptap/extension-table-header';
import TableRow from '@tiptap/extension-table-row';
import TextAlign from '@tiptap/extension-text-align';
import TextStyle from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';
import StarterKit from '@tiptap/starter-kit';
import Placeholder from '@tiptap/extension-placeholder';
import ImageResize from 'tiptap-extension-resize-image';

// import { CloseRounded } from '@mui/icons-material';
import { requestApi } from 'src/mocks/request';
import './styles.css';
import TipTapToolbar from './TipTapToolbar';

// const IconButtonWrapper = styled(IconButton)(
//   ({ theme }) => `
//     transition: ${theme.transitions.create(['transform', 'background'])};
//     transform: scale(1);
//     transform-origin: center;

//     &:hover {
//         transform: scale(1.1);
//     }
//   `
// );

const handleUploadImage = async (file) => {
  const formData = new FormData();
  formData.append('files', file);

  try {
    const response = await requestApi.uploadFile(formData);
    if (response?.status === 'SUCCESS') {
      const imageLink = response.data.uploadSuccess[0].path;
      return imageLink;
    } else {
      throw new Error('Failed to upload');
    }
  } catch (error) {
    console.error('Error uploading image:', error);
    return null;
  }
};

const extensions = (dynamicPlaceholder) => [
  Color.configure({ types: [TextStyle.name, ListItem.name] }),
  TextStyle.configure({ types: [ListItem.name] }),
  Highlight.configure({ multicolor: true }),
  TextAlign.configure({
    types: ['heading', 'paragraph']
  }),
  StarterKit.configure({
    bulletList: {
      keepMarks: true,
      keepAttributes: false // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    },
    orderedList: {
      keepMarks: true,
      keepAttributes: false // TODO : Making this as `false` becase marks are not preserved when I try to preserve attrs, awaiting a bit of help
    }
  }),
  Placeholder.configure({
    // Use a placeholder:
    placeholder: dynamicPlaceholder
    // Use different placeholders depending on the node type:
    // placeholder: ({ node }) => {
    //   console.log(node.type);

    //   // if (node.type.name === 'heading') {
    //   //   return 'What’s the title?'
    //   // }

    //   return 'Can you add some further context?'
    // },
  }),
  Image,
  // Image.configure({
  //   // to render images inline
  //   inline: true // useful if migrate from Quill to Tiptap
  // }),
  // ResizableImage,
  ImageResize,
  // commented out below extensions, coz these are already included in StarterKit
  // DropCursor.configure({
  //   width: 2
  // }),
  // Document,
  // Paragraph,
  // Text,
  // GapCursor,
  Underline,
  Superscript,
  Subscript,
  Table.configure({
    resizable: true
  }),
  TableRow,
  TableHeader,
  TableCell,
  FileHandler.configure({
    allowedMimeTypes: ['image/png', 'image/jpeg', 'image/gif', 'image/webp'],
    // Handle image drag-and-drop
    onDrop: async (currentEditor, files, pos) => {
      for (const file of files) {
        const imageUrl = await handleUploadImage(file); // Upload the file
        if (imageUrl) {
          currentEditor
            .chain()
            .insertContentAt(pos, {
              type: 'image',
              // type: 'resizableImage', // Use 'resizableImage' instead of 'image'
              attrs: { src: imageUrl }
            })
            .focus()
            .run();
        }
      }
    },

    // Handle image paste
    onPaste: async (currentEditor, files, htmlContent) => {
      if (htmlContent) {
        return false;
      }

      for (const file of files) {
        const imageUrl = await handleUploadImage(file); // Upload the file
        if (imageUrl) {
          currentEditor
            .chain()
            .insertContentAt(currentEditor.state.selection.anchor, {
              type: 'image',
              // type: 'resizableImage', // Use 'resizableImage' instead of 'image'
              attrs: { src: imageUrl }
            })
            .focus()
            .run();
        }
      }
    }
  })
];

const TipTapEditor = ({
  name,
  value: initialValue,
  onChange,
  placeholder = 'Write something …'
}) => {
  const theme = useTheme();
  const [editorValue, setEditorValue] = useState(initialValue || '');
  // const [selectedImage, setSelectedImage] = useState(null);
  // const [imagePosition, setImagePosition] = useState({ top: 0, left: 0 });

  const editor = useEditor({
    extensions: extensions(placeholder),
    content: editorValue,
    autofocus: true,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      if (onChange) {
        onChange(html);
      }
    }
    // editorProps: {
    //   handleClick(view, pos, event) {
    //     const { node } = view.state.selection;
    //     if (node && node.type.name === 'image') {
    //       const imageElement = document.querySelector(
    //         `img[src="${node.attrs.src}"]`
    //       );
    //       if (imageElement) {
    //         const rect = imageElement.getBoundingClientRect();
    //         setImagePosition({ top: rect.top, left: rect.left });
    //         setSelectedImage(node.attrs.src);
    //       }
    //     } else {
    //       setSelectedImage(null); // Reset when not an image
    //     }
    //     return false;
    //   }
    // }
  });

  // const deleteImage = async () => {
  //   if (!selectedImage) return;

  //   // const isDeleted = await handleDeleteImageFromServer(selectedImage);
  //   // if (isDeleted) {
  //   editor.chain().focus().deleteSelection().run(); // Remove from editor
  //   setSelectedImage(null); // Clear the selected image
  //   // }
  // };

  useEffect(() => {
    if (editor && initialValue !== editor.getHTML()) {
      editor.commands.setContent(initialValue);
    }
  }, [editor, initialValue]);

  if (!editor) {
    return null;
  }

  // console.log('selectedImage', selectedImage);
  // console.log('imagePosition', imagePosition);
  return (
    <Box
      sx={{
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: '6px',
        position: 'relative'
      }}
    >
      {/* {selectedImage && (
        <IconButtonWrapper
          size="small"
          onClick={deleteImage}
          sx={{
            top: `${imagePosition.top - 210}px`,
            left: `${imagePosition.left - 26}px`, // Add some padding from the image
            cursor: 'pointer',
            zIndex: 1000,
            backgroundColor: `${theme.colors.error.lighter}`,
            color: `${theme.colors.error.main}`,
            transition: `${theme.transitions.create(['all'])}`,

            '&:hover': {
              backgroundColor: `${theme.colors.error.main}`,
              color: `${theme.palette.getContrastText(theme.colors.error.main)}`
            }
          }}
        >
          <CloseRounded fontSize="small" />
        </IconButtonWrapper>
      )} */}
      <Box
        sx={{
          p: '10px',
          borderRadius: ' 6px',
          borderBottomLeftRadius: 0,
          borderBottomRightRadius: 0,
          borderBottom: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.default,
          overflowX: 'scroll',
          scrollbarWidth: 'thin'
        }}
      >
        <TipTapToolbar editor={editor} />
      </Box>
      <EditorContent
        editor={editor}
        name={name}
        style={{
          maxHeight: '80vh',
          overflow: 'auto',
          scrollbarWidth: 'thin'
        }}
      />
    </Box>
  );
};
export default TipTapEditor;
