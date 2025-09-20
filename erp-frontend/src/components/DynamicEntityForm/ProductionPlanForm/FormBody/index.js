import { CircularProgress, styled, Tabs, Tab, Grid } from '@mui/material';
import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import PropTypes from 'prop-types';

import useDynamicFormLogic from 'src/hooks/useDynamicFormLogic';
import PlanOverviewTab from './PlanOverviewTab';
import MaterialPlanningTab from './MaterialPlanningTab';
import ProductionSchedulingTab from './ProductionSchedulingTab';

const TabsWrapper = styled(Tabs)(
  () => `
    .MuiTabs-scrollableX {
      overflow-x: auto !important;

      .MuiTabs-indicator {
        box-shadow: none;
      }
    }
`
);

const FormBody = ({ currentItem }) => {
  const { t } = useTranslation();
  const { initialValues, validationSchema, handleFormSubmit } =
    useDynamicFormLogic({
      currentItem,
      isCustomForm: true
    });
  const [currentTab, setCurrentTab] = useState('material_planning');

  const tabs = [
    { value: 'plan_overview', label: t('Plan Overview') },
    { value: 'material_planning', label: t('Material Planning') },
    { value: 'production_scheduling', label: t('Production Scheduling') }
  ];

  const handleTabsChange = (_event, value) => {
    setCurrentTab(value);
  };

  if (!initialValues || !validationSchema) return <CircularProgress />;

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleFormSubmit}
    >
      {({ handleSubmit }) => (
        <>
          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TabsWrapper
                  onChange={handleTabsChange}
                  value={currentTab}
                  variant="scrollable"
                  scrollButtons="auto"
                  textColor="primary"
                  indicatorColor="primary"
                >
                  {tabs.map((tab) => (
                    <Tab key={tab.value} label={tab.label} value={tab.value} />
                  ))}
                </TabsWrapper>
              </Grid>
              <Grid item xs={12}>
                {currentTab === 'plan_overview' && <PlanOverviewTab />}
                {currentTab === 'material_planning' && <MaterialPlanningTab />}
                {currentTab === 'production_scheduling' && (
                  <ProductionSchedulingTab currentItem={currentItem} />
                )}
              </Grid>
            </Grid>
          </form>
        </>
      )}
    </Formik>
  );
};

FormBody.propTypes = {
  currentItem: PropTypes.object
};

export default FormBody;
