import grapesjs from 'grapesjs';
import { useContext, useEffect, useRef, useState } from 'react';

import { Button } from '@mui/material';
import 'grapesjs/dist/css/grapes.min.css';
import { useDispatch, useSelector } from 'react-redux';
import { PageBuilderContext } from 'src/contexts/PageBuilderContext';
import { getSchemaAsync, selectSchema } from 'src/slices/schemaSlice';
import { grapesjsCommands } from './config/commands';
import './config/editor.css';
import New from './new';
import PreviewDialog from './previewDialog';

export default function PageBuilder() {
  const dispatch = useDispatch();
  const [jsonData, setJsonData] = useState([]);
  const editorRef = useRef(null);
  const [editor, setEditor] = useState(null);
  const { setEntityItems, editorSettings } = useContext(PageBuilderContext);

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const url = window.location.href;
  const match = url.match(/\/([^\/-]+)-\d+/);
  const entity = match ? match[1] : null;

  const schema = useSelector(selectSchema);

  useEffect(() => {
    dispatch(getSchemaAsync({ endPoint: entity }));
  }, [entity]);

  useEffect(() => {
    if (schema) {
      const keys = Object?.keys(schema);
      setEntityItems(keys);
    }
  }, [schema]);

  useEffect(() => {
    const editor = grapesjs.init(editorSettings);
    editorRef.current = editor;
    setEditor(editor);
    grapesjsCommands(editor);
    // console.log(editor.getComponents());

    const json = editor.getHtml(); // Get the HTML structure
    const css = editor.getCss(); // Get the CSS styles
    const components = editor.getComponents(); // Get the components data

    const projectData = {
      html: json,
      css: css,
      components: components
    };

    console.log(projectData);
    // console.log(JSON.stringify(projectData));
    // console.log(editor.getProjectData());
    // let data = JSON.stringify(editor.Components.getComponents());
    console.log(editorRef.current.getComponents(), 'new editor instance');
    console.log(editor.getComponents(), 'new instance');
    console.log(JSON.stringify(editor.getComponents()));
    // console.log(data);
    // setJsonData(data);

    const jsonComponents = components.filter(
      (component) =>
        component.getType() !== 'asset' && component.getType() !== 'wrapper'
    );

    console.log(JSON.stringify(jsonComponents));

    return () => {
      // document.querySelector('.panel__top').innerHTML = '';
      editor.destroy();
    };
  }, [editorSettings]);

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem('gjsProject'));
    setJsonData(data);
  }, []);

  // console.log(jsonData);

  return (
    <div>
      {/* {handleClickOpen} */}
      {/* <New /> */}
      <Button onClick={handleClickOpen}>Preview</Button>
      <PreviewDialog
        open={open}
        handleClose={handleClose}
        jsonData={jsonData}
      />
      <div
        className="panel__top"
        style={{
          p: 0,
          width: '100%',
          display: 'flex',
          position: 'initial',
          justifyContent: 'space-between',
          boxShadow: '10px 10px 5px #888888 !important'
        }}
      >
        <div
          className="panel__basic-actions"
          style={{ position: 'initial' }}
        ></div>
        <div className="panel__devices" style={{ position: 'initial' }}></div>
        {/* <div className="panel__preview" style={{ position: 'initial' }}></div> */}
        <div className="panel__switcher" style={{ position: 'initial' }}></div>
      </div>
      <div className="editor-row">
        <div className="editor-canvas">
          <div
            // ref={editorRef}
            id="gjs2"
            style={{ flexGrow: 1, minHeight: '100vh', height: '100%' }}
          />
        </div>
        <div className="panel__right">
          <div className="entity-blocks-container"></div>
          <div className="blocks-container"></div>
          <div className="layers-container"></div>
          <div className="styles-container"></div>
          <div className="traits-container"></div>
        </div>
      </div>
    </div>
  );
}
