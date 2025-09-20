import { Grid } from '@mui/material';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from './PageHeader';
import FormBody from './FormBody';
import useDyFetchDataById from 'src/hooks/useDyFetchDataById';
import CreateEditPageLoader from 'src/components/SkeltonLoaders/CreateEditPageLoader';

const MaterialRequestForm = () => {
  const { currentItem, isFetching, setCurrentItem } = useDyFetchDataById();
  if (isFetching) return <CreateEditPageLoader />;
  return (
    <>
      <PageTitleWrapper>
        <PageHeader currentItem={currentItem} />
      </PageTitleWrapper>
      <Grid
        container
        direction="row"
        justifyContent="center"
        alignItems="stretch"
        spacing={4}
      >
        <Grid item xs={12}>
          <FormBody currentItem={currentItem} setCurrentItem={setCurrentItem} />
        </Grid>
      </Grid>
    </>
  );
};

export default MaterialRequestForm;
