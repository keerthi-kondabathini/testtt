import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import PageTitleWrapper from 'src/components/PageTitleWrapper';
import PageHeader from './PageHeader';
import { Form, Formik } from 'formik';
import { requestApi } from 'src/mocks/request';
import { sanitizeFormData } from 'src/utils/sanitizeFormData';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import useDyFetchDataById from 'src/hooks/useDyFetchDataById';
import StockDetailsCard from './StockDetailsCard';
import useFetchData from 'src/hooks/useFetchData';
import StockAuditEditLoader from '../StockAuditEdit/StockAuditEditLoader';
import { Navigate } from 'react-router';

const InitialStock = () => {
  const [stockAdding, setStockAdding] = useState(false);
  const { schema } = useEntityPageConfig('audit_record');
  const { currentItem, isFetching } = useDyFetchDataById();
  const { data: auditRecords, isFetching: auditRecFetching } = useFetchData(
    {
      endPoint: 'audit_record',
      populate: 'product location',
      select: ['product', 'location', 'actual_quantity'],
      query: { audit: currentItem?.id }
    },
    false,
    Boolean(currentItem?.id)
  );
  const handleAddStock = async (values, { setFieldValue }) => {
    setStockAdding(true);
    let warehouseId = currentItem?.warehouse?.id;
    let auditId = currentItem?.id;
    const sanitizedData = values.products.reduce((acc, product) => {
      if (!product.id) {
        const { createData } = sanitizeFormData(
          product,
          schema,
          Object.keys(product)
        );
        acc.push({ ...createData, audit: auditId, warehouse: warehouseId });

        // If product has an id and needs to be updated
      } else if (product.id && product.isUpdate) {
        const { set, unset } = sanitizeFormData(product, schema, [
          'product',
          'location',
          'actual_quantity'
        ]);
        acc.push({
          id: product.id,
          $set: set,
          $unset: unset
        });
      }

      return acc;
    }, []);
    if (sanitizedData?.length > 0) {
      const payload = {
        endPoint: 'audit_record',
        data: {
          data: sanitizedData
        }
      };

      await requestApi.createBulkData(payload);
      const fetchAuditRec = {
        endPoint: 'audit_record',
        populate: 'product location',
        select: ['product', 'location', 'actual_quantity'],
        query: { audit: currentItem?.id }
      };
      const response = await requestApi.getData(fetchAuditRec);
      if (response?.data?.data?.length) {
        setFieldValue('products', response.data.data);
      }
    }
    setStockAdding(false);
  };

  if (
    currentItem?.status === 'confirmed' ||
    currentItem?.status === 'reconcilled'
  ) {
    return (
      <Navigate
        to={`/stock_audit/stock-reconciliation/${currentItem?.id}`}
        replace
      />
    );
  }

  if (isFetching || auditRecFetching) return <StockAuditEditLoader />;

  return (
    <>
      <Helmet>
        <title>Add Initial Stock</title>
      </Helmet>

      <Formik
        initialValues={{ products: auditRecords || [] }}
        onSubmit={handleAddStock}
      >
        {() => (
          <Form>
            <PageTitleWrapper>
              <PageHeader currentItem={currentItem} stockAdding={stockAdding} />
            </PageTitleWrapper>

            <Grid container spacing={1}>
              <Grid item xs={12}>
                <StockDetailsCard warehouseId={currentItem?.warehouse?.id} />
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default InitialStock;

// import React, { useState } from 'react';
// import { useNavigate } from 'react-router';
// import { Grid, Skeleton } from '@mui/material';
// import { Helmet } from 'react-helmet-async';
// import PageTitleWrapper from 'src/components/PageTitleWrapper';
// import PageHeader from './PageHeader';
// import { Form, Formik } from 'formik';
// import { requestApi } from 'src/mocks/request';
// import { sanitizeFormData } from 'src/utils/sanitizeFormData';
// import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
// import useRefMounted from 'src/hooks/useRefMounted';
// import useDyFetchDataById from 'src/hooks/useDyFetchDataById';
// import StockDetailsCard from './StockDetailsCard';
// import useFetchData from 'src/hooks/useFetchData';
// import CommonModal from 'src/components/CommonModal.js';
// import ConfirmationModal from 'src/components/ConfirmationModal';

// const InitialStock = ({ endPoint }) => {
//   const navigate = useNavigate();
//   const [submitting, setSubmitting] = useState(false);
//   const [modalOpen, setModalOpen] = useState(false);
//   const isMounted = useRefMounted();
//   const { schema } = useEntityPageConfig('audit_record');
//   const { currentItem, isFetching } = useDyFetchDataById();
//   const { data: auditRecords, isFetching: auditRecFetching } = useFetchData(
//     {
//       endPoint: 'audit_record',
//       populate: 'product location',
//       select: ['product', 'location', 'actual_quantity'],
//       query: { audit: currentItem?.id }
//     },
//     false,
//     Boolean(endPoint === 'stock_audit' && currentItem?.id)
//   );
//   let warehouseId =
//     endPoint === 'stock_audit' ? currentItem?.warehouse?.id : currentItem?.id;
//   const handleSubmit = async (values) => {
//     setSubmitting(true);
//     try {
//       const auditId =
//         endPoint === 'stock_audit'
//           ? currentItem?.id
//           : await createAuditAndGetId();
//       // If the auditId is available, proceed with the rest of the logic
//       if (auditId) {
//         const sanitizedData = values.products.reduce((acc, product) => {
//           // If no id, handle create case
//           if (!product.id) {
//             const { createData } = sanitizeFormData(
//               product,
//               schema,
//               Object.keys(product)
//             );
//             acc.push({ ...createData, audit: auditId, warehouse: warehouseId });

//             // If product has an id and needs to be updated
//           } else if (product.id && product.isUpdate) {
//             const { set, unset } = sanitizeFormData(product, schema, [
//               'product',
//               'location',
//               'actual_quantity'
//             ]);
//             acc.push({
//               id: product.id,
//               $set: set,
//               $unset: unset
//             });
//           }

//           // If no action is required, don't push anything
//           return acc;
//         }, []); // Start with an empty array
//         if (sanitizedData?.length > 0) {
//           const payload = {
//             endPoint: 'audit_record',
//             data: {
//               data: sanitizedData
//             }
//           };

//           await requestApi.createBulkData(payload);
//         }
//         if (modalOpen) {
//           await handleConfirmStockEntry(auditId);
//           setModalOpen(false);
//         }
//         navigate('/stock_audit');
//       }
//     } finally {
//       if (isMounted.current) setSubmitting(false);
//     }
//   };
//   // Helper function to create audit and get the ID
//   const createAuditAndGetId = async () => {
//     const auditPayload = {
//       endPoint: 'stock_audit',
//       data: {
//         audit_type: 'initial_stock',
//         warehouse: currentItem?.id
//       }
//     };

//     const auditResponse = await requestApi.createData(auditPayload);
//     return auditResponse?.data?.id;
//   };
//   const handleConfirmStockEntry = async (auditId) => {
//     const payload = {
//       endPoint: 'stock_audit',
//       id: auditId,
//       data: {
//         status: 'submitted'
//       }
//     };
//     await requestApi.updateData(payload);
//   };

//   if (isFetching || auditRecFetching)
//     return <Skeleton height={20} width={'100%'} />;

//   return (
//     <>
//       <Helmet>
//         <title>Initial Stock</title>
//       </Helmet>

//       <Formik
//         initialValues={{ products: auditRecords || [] }}
//         onSubmit={handleSubmit}
//       >
//         {({ values }) => (
//           <Form>
//             <PageTitleWrapper>
//               <PageHeader
//                 setModalOpen={setModalOpen}
//                 endPoint={endPoint}
//                 currentItem={currentItem}
//                 submitting={submitting}
//               />
//             </PageTitleWrapper>

//             <Grid container spacing={1}>
//               <Grid item xs={12}>
//                 <StockDetailsCard warehouseId={warehouseId} />
//               </Grid>
//             </Grid>
//             <ConfirmationModal
//               title={`Confirm Stock Entry`}
//               description={
//                 'This will submit the stock records and lock the entries. You will not be able to add or modify stock entries afterward. Are you sure you want to proceed?'
//               }
//               confirmBtnConfig={{
//                 name: 'Confirm',
//                 variant: 'contained',
//                 color: 'primary'
//               }}
//               wayOutBtnConfig={{
//                 name: 'Cancel',
//                 variant: 'outlined',
//                 color: 'warning'
//               }}
//               open={modalOpen}
//               onClose={() => setModalOpen(false)}
//               // isLoading={status.deleteData}
//               onConfirm={() => handleSubmit(values)}
//             />
//           </Form>
//         )}
//       </Formik>
//     </>
//   );
// };

// export default InitialStock;
