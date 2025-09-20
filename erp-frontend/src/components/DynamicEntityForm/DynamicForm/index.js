import React from 'react';
import PageHeader from './PageHeader';
import { Grid } from '@mui/material';
import DyFormBody from './DyFormBody';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import CreateEditPageLoader from 'src/components/SkeltonLoaders/CreateEditPageLoader';
import useDyFetchDataById from 'src/hooks/useDyFetchDataById';

const DynamicForm = () => {
  const { currentItem, isFetching } = useDyFetchDataById();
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
          <DyFormBody currentItem={currentItem} />
        </Grid>
      </Grid>
    </>
  );
};

export default DynamicForm;
