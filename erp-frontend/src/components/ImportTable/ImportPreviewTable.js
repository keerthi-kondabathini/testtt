import { CloseRounded, DeleteOutlineOutlined } from '@mui/icons-material';
import {
  Box,
  Card,
  IconButton,
  LinearProgress,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
  useTheme
} from '@mui/material';
import { useEffect, useState } from 'react';
import Scrollbar from 'src/components/Scrollbar';
import useEntityPageConfig from 'src/hooks/useEntityPageConfig';
import RenderInputCell from './RenderInputCell';

export default function ImportPreviewTable({
  uploadFileData,
  endPoint,
  nestedSchema,
  setUploadFileData,
  tableHeaders,
  setTableHeaders,
  setIsFieldDirty,
  fieldToShow,
  setFieldToShow,
  fieldErrors
}) {
  // console.log('Table Headers::S3', tableHeaders);
  // console.log('Filtered Data::S3', uploadFileData);

  const theme = useTheme();
  let { schema } = useEntityPageConfig(endPoint);
  const [paginatedData, setPaginatedData] = useState(null);
  const [page, setPage] = useState(0);
  const [limit, setLimit] = useState(10);
  const [pageCount, setPageCount] = useState(uploadFileData?.length || 0);
  const [fileLoading, setFileLoading] = useState(true);
  if (nestedSchema) schema = nestedSchema;
  const handleChange = (e, rowIndex, header) => {
    setIsFieldDirty(true);
    const newData = [...uploadFileData];
    newData[rowIndex][header] = e.target.value;
    setUploadFileData(newData);
  };

  const handleDeleteRow = (rowIndex) => {
    const newData = uploadFileData?.filter((_, index) => index !== rowIndex);
    setUploadFileData(newData);
  };

  const handleDeleteColumn = (header) => {
    // Remove the header from the tableHeaders array
    const newHeaders = tableHeaders?.filter(
      (colHeader) => colHeader !== header
    );
    setTableHeaders(newHeaders); // Update table headers state

    // Remove the column data from each row
    const updatedData = uploadFileData?.map((row) => {
      const newRow = { ...row };
      delete newRow[header];
      return newRow;
    });
    setUploadFileData(updatedData); // Update the row data
    setIsFieldDirty(true);
  };

  useEffect(() => {
    let delay;
    if (uploadFileData) {
      setPageCount(uploadFileData.length);
      const startIndex = (page - 0) * limit;
      const endIndex = startIndex + limit;
      const currentPageData = uploadFileData?.slice(startIndex, endIndex);
      setPaginatedData(currentPageData);
      delay = setTimeout(() => {
        setFileLoading(false);
      }, 1000);
    }

    return () => {
      clearTimeout(delay);
    };
  }, [uploadFileData, page, limit]);

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleLimitChange = (event) => {
    setPage(0);
    setLimit(parseInt(event.target.value));
  };

  const handleFieldToShowChange = (e, header) => {
    setIsFieldDirty(true);
    const selectedField = e.target.value;
    setFieldToShow((prev) => {
      const updatedFields = prev.map((item) =>
        item.fieldName === header ? { ...item, selectedField } : item
      );
      return updatedFields;
    });
  };

  return (
    <>
      {fileLoading && (
        <Box sx={{ py: 2 }}>
          <Typography variant="body1" gutterBottom>
            Loading file. Please wait...
          </Typography>
          <LinearProgress />
        </Box>
      )}
      <Card
        sx={{
          boxShadow: 'none',
          border: `1px solid ${theme.palette.divider}`
        }}
      >
        <TableContainer sx={{ width: '100%' }}>
          <Scrollbar horizontal={true} maxHeight={340}>
            <Table
              size="small"
              stickyHeader
              aria-label="preview table"
              sx={{ borderCollapse: 'collapse', tableLayout: 'auto' }}
            >
              <TableHead>
                <TableRow>
                  <TableCell
                    align="center"
                    sx={{
                      border: `1px solid ${theme.palette.divider}`,
                      borderLeft: 0,
                      borderTop: 0
                    }}
                  ></TableCell>
                  {tableHeaders?.map((header) => {
                    const field = fieldToShow?.find(
                      (item) => item.fieldName === header
                    );
                    return (
                      <TableCell
                        key={header}
                        sx={{
                          py: 0.5,
                          border: `1px solid ${theme.palette.divider}`,
                          borderTop: 0
                        }}
                      >
                        <Stack
                          direction="row"
                          alignItems="center"
                          justifyContent="space-between"
                          gap={1}
                        >
                          <span>{header}</span>
                          {field && (
                            <Select
                              size="small"
                              fullWidth
                              MenuProps={{
                                PaperProps: { sx: { padding: '0' } },
                                MenuListProps: { sx: { padding: '2px 4px' } }
                              }}
                              sx={{
                                '& .MuiSelect-select': {
                                  padding: '2px 6px',
                                  fontSize: '12px',
                                  fontWeight: '600'
                                }
                              }}
                              value={field.selectedField || ''}
                              onChange={(e) =>
                                handleFieldToShowChange(e, header)
                              }
                            >
                              {field.fields.map((fieldOption) => (
                                <MenuItem key={fieldOption} value={fieldOption}>
                                  {fieldOption}
                                </MenuItem>
                              ))}
                            </Select>
                          )}
                          <Tooltip title="Delete Column">
                            <IconButton
                              color="secondary"
                              size="small"
                              onClick={() => handleDeleteColumn(header)}
                            >
                              <DeleteOutlineOutlined fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </TableCell>
                    );
                  })}
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData?.map((item, rowIndex) => (
                  <TableRow key={rowIndex}>
                    <TableCell
                      sx={{
                        border: `1px solid ${theme.palette.divider}`,
                        borderLeft: 0
                      }}
                      align="center"
                    >
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleDeleteRow(rowIndex)}
                      >
                        <CloseRounded fontSize="small" />
                      </IconButton>
                    </TableCell>
                    {tableHeaders?.map((header) => (
                      <TableCell
                        key={header}
                        sx={{
                          whiteSpace: 'nowrap',
                          border: `1px solid ${theme.palette.divider}`
                        }}
                      >
                        <RenderInputCell
                          item={item}
                          rowIndex={rowIndex}
                          header={header}
                          fieldErrors={fieldErrors}
                          schema={schema}
                          handleChange={handleChange}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Scrollbar>
        </TableContainer>

        {pageCount > 0 && (
          <Box
            sx={{
              boxShadow: '0px -9px 16px rgba(159, 162, 191, .18)'
            }}
          >
            <TablePagination
              component="div"
              count={pageCount}
              onPageChange={handlePageChange}
              onRowsPerPageChange={handleLimitChange}
              page={page}
              rowsPerPage={limit}
              rowsPerPageOptions={[5, 10, 20, 50]}
            />
          </Box>
        )}
      </Card>
    </>
  );
}
