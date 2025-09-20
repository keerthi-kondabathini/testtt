import { Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from './PageHeader';
import useDyFetchDataById from 'src/hooks/useDyFetchDataById';
import OverviewCard from './OverviewCard';
import StockAuditViewLoader from '../StockAuditViewLoader';
import DeviationReportTable from './DeviationReportTable';
import ApprovalActionBox from 'src/content/management/ViewPage/ApprovalActionBox';
const DeviationReportView = () => {
  const { currentItem, isFetching, setCurrentItem } = useDyFetchDataById();
  if (isFetching) return <StockAuditViewLoader title={'Deviation Report'} />;
  return (
    <>
      <Helmet>
        <title>Deviation Report</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader currentItem={currentItem} setCurrentItem={setCurrentItem} />
      </PageTitleWrapper>
      <Grid container spacing={1}>
        {currentItem?.audit_type === 'stock_audit' && (
          <Grid item xs={12}>
            <OverviewCard currentItem={currentItem} />
          </Grid>
        )}
        <Grid item xs={12}>
          <DeviationReportTable currentItem={currentItem} />
        </Grid>
      </Grid>
      <ApprovalActionBox data={currentItem} />
    </>
  );
};

export default DeviationReportView;
