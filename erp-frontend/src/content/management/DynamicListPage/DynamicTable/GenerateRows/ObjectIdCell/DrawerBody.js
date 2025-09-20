import {
  Box,
  Chip,
  Divider,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import ComingSoonPage from 'src/components/ComingSoonPage';
import ViewPageLoader from 'src/components/SkeltonLoaders/ViewPageLoader';
import CustomViewPage from 'src/content/management/ViewPage/CustomViewPage';
import TemplateViewPage from 'src/content/management/ViewPage/TemplateViewPage';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import useViewPageConfig from 'src/hooks/useViewPageConfig';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import {
  capitalizeAndRemoveChar,
  getPopulateString
} from 'src/services/commonService';
import { useState } from 'react';
import DrawerEditForm from './DrawerEditForm';
const DrawerBody = ({ entity, itemId, toggleDrawer }) => {
  const [isModeChange, setModeChange] = useState(false);
  const [viewOrEdit, setViewOrEdit] = useState('view');
  let {
    schema,
    entitySetting,
    isFetching: isSchemaFetching
  } = useEntityPageConfig(entity);
  const populateString = getPopulateString(schema, Object.keys(schema || {}));
  let { isLoading, isCustomPage, currentItem, template } = useViewPageConfig(
    entity,
    entitySetting,
    populateString,
    itemId
  );

  const handleModeSwitch = (mode) => {
    setModeChange(true);
    setTimeout(() => {
      setViewOrEdit(mode);
      setModeChange(false);
    }, 500);
  };

  let title =
    currentItem.number || currentItem.name || capitalizeAndRemoveChar(entity);

  if (isSchemaFetching || isLoading) return <ViewPageLoader />;
  return (
    <>
      <Stack
        px={2}
        py={1}
        direction={'row'}
        alignItems={'center'}
        justifyContent={'space-between'}
      >
        <Stack
          direction={'row'}
          alignItems={'center'}
          flexWrap={'wrap'}
          spacing={1}
        >
          <Typography variant="h4">{title}</Typography>
          {currentItem?.status && (
            <Chip size="small" label={currentItem?.status} />
          )}
        </Stack>
        <Stack direction={'row'} alignItems={'center'}>
          {viewOrEdit === 'view' ? (
            <Tooltip title={'Edit'}>
              <IconButton
                color="primary"
                onClick={() => handleModeSwitch('edit')}
              >
                <EditIcon />
              </IconButton>
            </Tooltip>
          ) : (
            <Tooltip title={'View'}>
              <IconButton
                color="primary"
                onClick={() => handleModeSwitch('view')}
              >
                <VisibilityOutlinedIcon />
              </IconButton>
            </Tooltip>
          )}
          <Tooltip title={'Close'}>
            <IconButton color="primary" onClick={toggleDrawer}>
              <CloseIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Stack>
      <Divider />
      <Box mt={1}>
        {isModeChange ? (
          <Typography variant="body1" p={2} textAlign={'center'}>
            Loading the {viewOrEdit} mode content. Please wait...
          </Typography>
        ) : viewOrEdit === 'edit' ? (
          <DrawerEditForm
            entity={entity}
            entitySetting={entitySetting}
            currentItem={currentItem}
            schema={schema}
          />
        ) : isCustomPage ? (
          <CustomViewPage data={currentItem} entity={entity} isDrawer={true} />
        ) : template ? (
          <TemplateViewPage
            template={template}
            isDrawer={true}
            getData={{ data: [currentItem] }}
            entity={entity}
            itemId={itemId}
          />
        ) : (
          <ComingSoonPage pageName={entity} />
        )}
      </Box>
    </>
  );
};

export default DrawerBody;
