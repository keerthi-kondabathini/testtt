import { useTheme } from '@emotion/react';
import SendIcon from '@mui/icons-material/Send';
import {
  Badge,
  Box,
  CircularProgress,
  IconButton,
  MenuItem,
  Select,
  Stack,
  Tooltip
} from '@mui/material';
import React, { useCallback, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CommonModal from 'src/components/CommonModal.js';
import useRefMounted from 'src/hooks/useRefMounted';
import { requestApi } from 'src/mocks/request';
import { selectDynamicPageConfig, setData } from 'src/slices/dynamicSlice';
import ApprovalStatusDetails from './ApprovalStatusDetails';

const getBadgeColor = (status) => {
  switch (status) {
    case 'PENDING':
      return 'warning';
    case 'APPROVED':
      return 'success';
    case 'REJECTED':
      return 'error';
    default:
      return 'secondary';
  }
};
const CombinedStatusApproval = ({ rowData, fieldname }) => {
  const dispatch = useDispatch();
  const [sending, setSending] = useState(false);
  const { entity, schema } = useSelector(selectDynamicPageConfig);
  const isMounted = useRefMounted();
  const { approval_id: approval, approval_status } = rowData;
  const [openModal, setOpenModal] = useState(false);

  const handleModal = () => {
    setOpenModal(!openModal);
  };

  const sendApproval = useCallback(async () => {
    setSending(true);
    try {
      const payload = {
        endPoint: 'approval',
        data: {
          entity,
          document_id: rowData.id
        }
      };
      const response = await requestApi.createData(payload);
      if (response?.data)
        dispatch(
          setData({
            ...rowData,
            approval_id: response.data,
            approval_status: 'PENDING'
          })
        );
    } catch (error) {
      console.log(error);
    } finally {
      if (isMounted.current) setSending(false);
    }
  }, [dispatch, entity, rowData]);
  // if (approval_status === 'NA') return rowData[fieldname];
  if (approval_status === 'NA')
    return (
      <StatusSelectField
        value={rowData[fieldname]}
        name={fieldname}
        options={schema[fieldname]?.enumValues}
        rowData={rowData}
        entity={entity}
      />
    );
  return (
    <>
      <Stack direction={'row'} alignItems={'center'}>
        {/* <span style={{ whiteSpace: 'nowrap' }}>{rowData[fieldname]}</span> */}
        <span style={{ whiteSpace: 'nowrap' }}>
          <StatusSelectField
            value={rowData[fieldname]}
            name={fieldname}
            options={schema[fieldname]?.enumValues}
            rowData={rowData}
            entity={entity}
          />
        </span>
        {approval_status === 'NOT SUBMITTED' ? (
          <Tooltip title={'Send Approval'} arrow>
            <IconButton
              disableFocusRipple
              disabled={sending}
              color="primary"
              sx={{ p: 0, ml: 0.5 }}
              onClick={sendApproval}
            >
              {sending ? (
                <CircularProgress size={12} />
              ) : (
                <SendIcon sx={{ fontSize: 12 }} />
              )}
            </IconButton>
          </Tooltip>
        ) : (
          <Tooltip title={approval_status} arrow>
            <Badge
              sx={{
                ml: 1,
                cursor: 'pointer',
                '& .MuiBadge-dot': {
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  transition: 'width 0.3s, height 0.3s',
                  '&:hover': {
                    width: 12,
                    height: 12
                  }
                }
              }}
              color={getBadgeColor(approval_status)}
              variant="dot"
              onClick={handleModal}
            />
          </Tooltip>
        )}
      </Stack>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        btnName={'Close'}
        title={'Approval Status'}
      >
        <ApprovalStatusDetails approval={approval} />
      </CommonModal>
    </>
  );
};

export default CombinedStatusApproval;

// todo: update in table status
const StatusSelectField = ({ value, name, options, rowData, entity }) => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const AllCapsOptions = options?.map((option) => option);

  // Assumption: options are in order of priority
  // show only the next possible options
  const optionsToShow = useMemo(() => {
    if (!value) {
      return [AllCapsOptions[0]]; // If no value, start with the first option (default)
    }

    const valueIndex = AllCapsOptions.indexOf(value);
    if (valueIndex > -1) {
      // options from the current value onwards
      return AllCapsOptions.slice(valueIndex);
    }

    return AllCapsOptions; // If value not found, show all options
  }, [value, AllCapsOptions]);

  const handleChange = async (event) => {
    try {
      const payload = {
        endPoint: entity,
        id: rowData.id,
        data: {
          status: event.target.value
        }
      };
      const res = await requestApi.updateData(payload);
      console.log(res, 'res');
      // ! not getting populated value in update response
      // that' the reason warehouse is not showing while updating the status
      if (res.data) {
        dispatch(setData(res.data));
      }
    } catch (error) {
      console.log('error updating status', error);
    }
  };

  return (
    <Select
      variant="standard"
      disableUnderline
      size="small"
      fullWidth
      MenuProps={{
        PaperProps: { sx: { padding: '0' } },
        MenuListProps: { sx: { padding: '2px 4px' } }
      }}
      inputProps={{
        sx: {
          padding: '0',
          width: 'fit-content'
        }
      }}
      IconComponent={null}
      sx={{
        width: 'auto',
        display: 'inline-block',
        '& .MuiSelect-select': {
          padding: '2px 6px',
          fontSize: '12px',
          fontWeight: '600',
          minWidth: 'fit-content',
          whiteSpace: 'nowrap'
        },
        '& .MuiSelect-icon': {
          display: 'none'
        },
        ':hover': {
          backgroundColor: theme.colors.secondary.lighter,
          borderRadius: '6px'
        }
      }}
      name={name}
      value={value || ''}
      onChange={handleChange}
    >
      {optionsToShow?.map((fieldOption) => (
        <MenuItem key={fieldOption} value={fieldOption}>
          {fieldOption?.toUpperCase()}
        </MenuItem>
      ))}
    </Select>
  );
};
