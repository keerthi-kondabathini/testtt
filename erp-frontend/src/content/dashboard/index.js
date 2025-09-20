import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import PageHeader from './PageHeader';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import { Card, CardContent, Grid, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  deleteWidgetById,
  getWidgetAsync,
  resetWidgetState,
  selectWidget
} from 'src/slices/widgetSlice';
import WidgetList from './WidgetList';
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import ProductSummary from './ProductSummary';
import InventorySummary from './InventorySummary';
import QuickActionCard from './QuickActionCard';
import BarChart from './BarChart';
import DoughnutChart from './DoughnutChart';
import RecentActivityCard from './RecentActivityCard';
import { arrayMove } from '@dnd-kit/sortable';
import DynamicWidgetCard from './DynamicWidget';
import ApprovalCard from './ApprovalCard';

function Dashboard() {
  const dispatch = useDispatch();
  const { widgets } = useSelector(selectWidget);
  const [dashboardWidgets, setDashboardWidgets] = useState([
    {
      id: 'product-summary',
      name: 'product-summary',
      component: <ProductSummary title={'Product Summary'} />,
      sizes: { xs: 12, md: 8 }
    },
    {
      id: 'inventory-summary',
      name: 'inventory-summary',
      component: <InventorySummary title={'Inventory Summary'} />,
      sizes: { xs: 12, md: 4 }
    },
    {
      id: 'quick-actions',
      name: 'quick-actions',
      component: <QuickActionCard title={'Quick Actions'} />,
      sizes: { xs: 12, md: 12 }
    },
    {
      id: 'Approvals',
      name: 'Approvals',
      component: <ApprovalCard title={'Approvals'} />,
      sizes: { xs: 12, md: 6 }
    },
    {
      id: 'recent-activity',
      name: 'recent-activity',
      component: <RecentActivityCard title={'Recent Activity'} />,
      sizes: { xs: 12, md: 6 }
    },
    {
      id: 'bar-chart',
      name: 'bar-chart',
      component: <BarChart />,
      sizes: { xs: 12, md: 6 }
    },
    {
      id: 'doughnut-chart',
      name: 'doughnut-chart',
      component: <DoughnutChart />,
      sizes: { xs: 12, md: 6 }
    }
  ]);

  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    dispatch(
      getWidgetAsync({
        endPoint: 'widget',
        pagination: true,
        sort: { createdAt: -1 }
      })
    );
    return () => dispatch(resetWidgetState());
  }, [dispatch]);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!active.id || !over?.id) return;

    if (!dashboardWidgets.some((widget) => widget.id === active.id)) {
      const newWidget = {
        id: active.id,
        component: <DynamicWidgetCard widgetId={active.id} />,
        sizes: { xs: 12, md: 6 }
      };
      const dropIndex = dashboardWidgets.findIndex(
        (widget) => widget.id === over?.id
      );
      if (dropIndex !== -1) {
        setDashboardWidgets((prevWidgets) => [
          ...prevWidgets.slice(0, dropIndex),
          newWidget,
          ...prevWidgets.slice(dropIndex)
        ]);
        // After adding new widget, delete the original widget from state
        // dispatch(deleteWidgetById(active.id));
      }
      return;
    }

    if (active.id !== over?.id) {
      const oldIndex = dashboardWidgets.findIndex(
        (widget) => widget.id === active.id
      );
      const newIndex = dashboardWidgets.findIndex(
        (widget) => widget.id === over.id
      );
      setDashboardWidgets((prevWidgets) =>
        arrayMove(prevWidgets, oldIndex, newIndex)
      );
    }
  };

  const sensors = useSensors(
    useSensor(MouseSensor),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5
      }
    })
  );

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <Helmet>
        <title>Dashboard</title>
      </Helmet>
      <PageTitleWrapper>
        <PageHeader />
      </PageTitleWrapper>
      <Grid container spacing={2}>
        <WidgetList widgets={dashboardWidgets} />
      </Grid>
      <DragOverlay>
        {activeId ? (
          <Grid item>
            <Card>
              <CardContent>
                <Typography variant="h6">
                  {dashboardWidgets.find((widget) => widget.id === activeId)
                    ?.name ||
                    widgets.find((widget) => widget.id === activeId)?.name ||
                    'No Card Name'}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default Dashboard;
