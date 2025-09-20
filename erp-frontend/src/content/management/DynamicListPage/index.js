import { Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { useSelector } from 'react-redux';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { selectTitle } from 'src/slices/dynamicSlice';
import TableComponent from './DynamicTable';
import PageHeader from './PageHeader';
import CustomTabs from 'src/components/CustomTabs';

const DynamicListPage = () => {
  const title = useSelector(selectTitle);
  return (
    <>
      <Helmet>
        <title>{title}</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader title={title} />
      </PageTitleWrapper>
      <Grid container spacing={1}>
        <CustomTabs />
        <Grid item xs={12}>
          <TableComponent title={title} />
        </Grid>
      </Grid>
    </>
  );
};

export default DynamicListPage;
