import { Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router';
import ComingSoonPage from 'src/components/ComingSoonPage';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import ViewPageLoader from 'src/components/SkeltonLoaders/ViewPageLoader';
import CustomViewPage from 'src/content/management/ViewPage/CustomViewPage';
import TemplateViewPage from 'src/content/management/ViewPage/TemplateViewPage';
import useViewPageConfig from 'src/hooks/useViewPageConfig';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';
import PageHeader from './PageHeader';
import ApprovalActionBox from './ApprovalActionBox';
const ViewPage = () => {
  const { id: itemId } = useParams();
  const { entity, entitySetting, populateString } = useSelector(
    selectDynamicPageConfig
  );
  // const data = useSelector(selectData);
  let { isLoading, isCustomPage, currentItem, template } = useViewPageConfig(
    entity,
    entitySetting,
    populateString,
    itemId
  );

  if (isLoading || !currentItem) return <ViewPageLoader />;
  return (
    <>
      <Helmet>
        <title>{entity} Details</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader data={currentItem} />
      </PageTitleWrapper>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        mb={'2vh'}
      >
        <Grid item xs={12}>
          {isCustomPage ? (
            <CustomViewPage data={currentItem} entity={entity} />
          ) : template ? (
            <TemplateViewPage
              template={template}
              getData={{ data: [currentItem] }}
              entity={entity}
              itemId={itemId}
            />
          ) : (
            <ComingSoonPage pageName={entity} />
          )}
        </Grid>
      </Grid>
      <ApprovalActionBox data={currentItem} />
    </>
  );
};

export default ViewPage;
