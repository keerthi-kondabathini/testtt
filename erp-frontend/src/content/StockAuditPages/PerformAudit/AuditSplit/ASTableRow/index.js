import {
  CircularProgress,
  IconButton,
  Stack,
  TableCell,
  TableRow,
  Tooltip
} from '@mui/material';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import { useState } from 'react';
import ImportTable from 'src/components/ImportTable';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import UserTableCell from './UserTableCell';
import CommonModal from 'src/components/CommonModal.js';
import AddStock from './AddStock';
import FileDownloadDoneIcon from '@mui/icons-material/FileDownloadDone';
import DownloadIcon from '@mui/icons-material/Download';
import { requestApi } from 'src/mocks/request';
import { downloadSampleFile } from 'src/utils/downloadSampleFile';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import { sanitizeFormData } from 'src/utils/sanitizeFormData';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
const ASTableRow = ({ currentItem, split }) => {
  const { schema } = useEntityPageConfig('audit_record');
  const [addStockModal, setAddStockModal] = useState(false);
  const { location = '', performed_by = '', verified_by = '' } = split;
  const [isDataUploaded, setDataUploaded] = useState(false);
  const [isUploading, setUploading] = useState(false);
  const [openImportModal, setImportModal] = useState(false);
  let getSampleData = async () => {
    let payload = {
      endPoint: 'stock_location',
      populate: 'product warehouse_location',
      select: ['product', 'quantity, warehouse_location'],
      query: { warehouse_location: location?.id }
    };
    let response = await requestApi.getData(payload);
    let stockLocations = response?.data?.data || [];
    return stockLocations.map((stockLocation) => ({
      product: stockLocation.product?.name || '',
      location:
        stockLocation.warehouse_location?.full_code ||
        stockLocation.warehouse_location?.code ||
        '',
      system_quantity: stockLocation?.quantity || 0,
      actual_quantity: 0
    }));
  };
  const handleImportData = async (importData) => {
    setUploading(true);
    let importProducts = importData.map((data) => ({
      product: data?.product || '',
      location: data?.location || '',
      actual_quantity: data.actual_quantity || '',
      system_quantity: data.system_quantity || '',
      reason: data.reason || ''
    }));
    if (importProducts?.length) {
      let response = await requestApi.getData({
        endPoint: 'audit_record',
        query: { audit: currentItem.id }
      });
      if (response?.data?.data?.length) {
        await requestApi.deleteMany({
          endPoint: 'audit_record',
          ids: { ids: response?.data?.data?.map((item) => item.id) }
        });
      }
      const sanitizedData = importProducts.reduce((acc, product) => {
        const { createData } = sanitizeFormData(
          product,
          schema,
          Object.keys(product)
        );
        acc.push({
          ...createData,
          audit: currentItem?.id,
          warehouse: currentItem?.warehouse?.id
        });
        return acc;
      }, []);
      await requestApi.createBulkData({
        endPoint: 'audit_record',
        data: {
          data: sanitizedData
        }
      });

      setDataUploaded(true);
      setImportModal(!openImportModal);
    }
    setUploading(false);
  };
  return (
    <>
      <TableRow>
        <TableCell> {location?.full_code || location?.code || ''}</TableCell>
        <TableCell>
          <UserTableCell user={performed_by} defaultText="No assignee" />
        </TableCell>
        <TableCell>
          <UserTableCell user={verified_by} defaultText="No verifier" />
        </TableCell>
        <TableCell>
          <Stack direction={'row'} alignItems={'center'} spacing={0.5}>
            {isUploading && <CircularProgress size={'1rem'} />}
            {!isUploading && isDataUploaded ? (
              <Tooltip title={'Uploaded'}>
                <IconButton size="small" color="success">
                  <CheckCircleOutlineIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            ) : (
              <Tooltip title={'Upload'}>
                <IconButton
                  size="small"
                  color="primary"
                  onClick={() => setImportModal(!openImportModal)}
                >
                  <UploadFileOutlinedIcon fontSize="small" color="primary" />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title={'Download'}>
              <IconButton
                size="small"
                color="primary"
                disabled={isUploading}
                onClick={() => downloadSampleFile(schema, getSampleData)}
              >
                <DownloadIcon fontSize="small" color="primary" />
              </IconButton>
            </Tooltip>
            <Tooltip title={'Review Stock'}>
              <IconButton
                size="small"
                color="primary"
                disabled={isUploading}
                onClick={() => setAddStockModal(!addStockModal)}
              >
                <Inventory2OutlinedIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        </TableCell>
      </TableRow>
      <CommonModal
        open={addStockModal}
        title={`Add Stock (${location?.full_code || location?.code || ''})`}
        handleModal={() => setAddStockModal(!addStockModal)}
        maxWidth="md"
      >
        <AddStock
          handleModal={() => setAddStockModal(!addStockModal)}
          location={location}
          currentItem={currentItem}
        />
      </CommonModal>
      {openImportModal && (
        <ImportTable
          open={openImportModal}
          getSampleData={getSampleData}
          handleModal={() => setImportModal(!openImportModal)}
          endPoint={'audit_record'}
          onValidated={handleImportData}
        />
      )}
    </>
  );
};

export default ASTableRow;
