import ProcessRequest from 'src/content/ProcessRequest';
import GrnForm from 'src/components/DynamicEntityForm/GrnForm';
import WorkflowForm from 'src/components/DynamicEntityForm/WorkflowForm';
import PerformTest from 'src/content/AnalysisPages/PerfomTest';
import ViewTestReport from 'src/content/AnalysisPages/ViewTestReport';
import InitialStock from 'src/content/StockAuditPages/InitialStock';
import StockAudit from 'src/content/WarehousePages/StockAudit';
import WorkOrderForm from 'src/components/DynamicEntityForm/WorkOrderForm';
import DeviationReportView from 'src/content/StockAuditPages/DeviationReportView';
import StockAuditEdit from 'src/content/StockAuditPages/StockAuditEdit';
import PerformAudit from 'src/content/StockAuditPages/PerformAudit';
import ReviewStock from 'src/content/StockAuditPages/ReviewStock';
import StartInitialStock from 'src/content/StockAuditPages/StartInitialStock';

export const customRoutesConfig = [
  {
    path: '/qc/view/:id',
    endPoint: 'qc',
    type: 'view',
    component: ViewTestReport
  },
  {
    path: '/qc/perform-test/:id',
    endPoint: 'qc',
    type: 'perform-test',
    component: PerformTest
  },
  {
    path: '/prs/process-request/:id',
    endPoint: 'prs',
    type: 'process-request',
    component: ProcessRequest
  },
  {
    path: '/work_orders/process/:id',
    endPoint: 'work_orders',
    type: 'process',
    component: WorkOrderForm
  },
  // initial stock route
  {
    path: '/stock_audit/start-initial-stock/:id',
    endPoint: 'warehouse',
    type: 'start-initial-stock',
    component: StartInitialStock
  },
  {
    path: '/stock_audit/add-initial-stock/:id',
    endPoint: 'stock_audit',
    type: 'add-initial-stock',
    component: InitialStock
  },
  {
    path: '/stock_audit/stock-reconciliation/:id',
    endPoint: 'stock_audit',
    type: 'stock-reconciliation',
    component: DeviationReportView
  },
  {
    path: '/stock_audit/view/:id',
    endPoint: 'stock_audit',
    type: 'view',
    component: DeviationReportView
  },
  //end
  {
    path: '/stock_audit/view/:id',
    endPoint: 'stock_audit',
    type: 'view',
    component: DeviationReportView
  },
  {
    path: '/stock_audit/deviation-report/:id',
    endPoint: 'stock_audit',
    type: 'deviation-report',
    component: DeviationReportView
  },
  {
    path: '/stock_audit/stock-audit-edit/:id',
    endPoint: 'stock_audit',
    type: 'stock-audit-edit',
    component: StockAuditEdit
  },
  {
    path: '/stock_audit/perform-audit/:id',
    endPoint: 'stock_audit',
    type: 'perform-audit',
    component: PerformAudit
  },
  {
    path: '/stock_audit/review-stock/:id',
    endPoint: 'stock_audit',
    type: 'review-stock',
    component: ReviewStock
  },
  {
    path: '/stock_audit/add-stock-audit/:id',
    endPoint: 'warehouse',
    type: 'stock-audit',
    component: StockAudit
  },
  { path: '/grn/edit/:id', endPoint: 'grn', type: 'edit', component: GrnForm },
  { path: '/grn/create', endPoint: 'grn', type: 'create', component: GrnForm },
  {
    path: '/workflows/edit/:id',
    endPoint: 'workflows',
    type: 'edit',
    component: WorkflowForm
  },
  {
    path: '/workflows/create',
    endPoint: 'workflows',
    type: 'create',
    component: WorkflowForm
  }
];
