import {
  Box,
  Button,
  IconButton,
  TableCell,
  TableRow,
  Typography
} from '@mui/material';
import React, { useMemo } from 'react';
import { useState } from 'react';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CustomPopover from 'src/components/CustomPopover';
import CommonModal from 'src/components/CommonModal.js';
import ApprovalForm from './ApprovalForm';
import { useSelector } from 'react-redux';
import { selectAppConfigData } from 'src/slices/appConfigSlice';
import CustomSwitchField from 'src/components/CustomFields/CustomSwitchField';
import { useDispatch } from 'react-redux';
import { updateApprovalSettingAsync } from 'src/slices/approvalSettingSlice';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';

const ApprovalTableRow = ({ approvalSetting }) => {
  const { documents } = useSelector(selectAppConfigData);
  const dispatch = useDispatch();
  const [openInfoBox, setInfoBoxOpen] = useState(null);
  const [openModal, setOpenModal] = useState(false);

  const handleInfoBoxOpen = (event) => {
    event.stopPropagation();
    setInfoBoxOpen((prev) => (!prev ? event.currentTarget : null));
  };

  const handleModal = (event) => {
    if (event) event.stopPropagation();
    setOpenModal(!openModal);
  };
  const handleRuleActive = async (value) => {
    const payload = {
      endPoint: 'approval_setting',
      id: approvalSetting.id,
      localUpdataData: {
        ...approvalSetting,
        isActive: value
      },
      data: {
        isActive: value
      }
    };
    dispatch(updateApprovalSettingAsync(payload));
  };
  const documentName = useMemo(() => {
    const document = documents.find(
      (doc) => doc.entity === approvalSetting.entity
    );
    return document ? document.name : 'Unknown Document';
  }, [documents, approvalSetting]);

  return (
    <>
      <TableRow>
        <TableCell>{documentName}</TableCell>
        <TableCell>
          <Button
            size="small"
            variant="outlined"
            onClick={handleModal}
            startIcon={
              approvalSetting?.custom_rule ? (
                <EditIcon color="primary" fontSize="small" />
              ) : (
                <AddIcon color="primary" fontSize="small" />
              )
            }
          >
            {approvalSetting?.custom_rule ? 'Edit Rule' : 'Add Rule'}
          </Button>
          <IconButton size="small" color="primary" onClick={handleInfoBoxOpen}>
            <InfoOutlinedIcon fontSize="small" />
          </IconButton>
        </TableCell>
        <TableCell>
          <CustomSwitchField
            checked={approvalSetting.isActive}
            onChange={(event) => handleRuleActive(event.target.checked)}
          />
        </TableCell>
      </TableRow>
      <CustomPopover
        anchorEl={openInfoBox}
        open={Boolean(openInfoBox)}
        onClose={handleInfoBoxOpen}
      >
        <Box p={2} maxWidth={300}>
          <Typography variant="body2">
            Getting approval for this document is easy! Your admin, department
            head, an approver, or anyone who can access it can give it a thumbs
            up.
          </Typography>
        </Box>
      </CustomPopover>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        title={'Configure Approval Rule'}
        maxWidth="md"
      >
        <ApprovalForm
          handleModal={handleModal}
          // setRuleType={setRuleType}
          approvalSetting={approvalSetting}
        />
      </CommonModal>
    </>
  );
};

export default ApprovalTableRow;

// import {
//   Box,
//   Stack,
//   TableCell,
//   TableRow,
//   ToggleButton,
//   ToggleButtonGroup,
//   Typography
// } from '@mui/material';
// import React, { useMemo } from 'react';
// import { useState } from 'react';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
// import SettingsIcon from '@mui/icons-material/Settings';
// import CustomPopover from 'src/components/CustomPopover';
// import CommonModal from 'src/components/CommonModal.js';
// import ApprovalForm from './ApprovalForm';
// import { useSelector } from 'react-redux';
// import { useDispatch } from 'react-redux';
// import { updateApprovalSettingAsync } from 'src/slices/approvalSettingSlice';
// import { selectAppConfigData } from 'src/slices/appConfigSlice';

// const ApprovalTableRow = ({ approvalSetting }) => {
//   const dispatch = useDispatch();
//   const { documents } = useSelector(selectAppConfigData);
//   const [ruleType, setRuleType] = useState(
//     approvalSetting.apply_default_rule
//       ? 'Default'
//       : approvalSetting.custom_rule
//       ? 'Custom'
//       : ''
//   );
//   const [anchorEl, setAnchorEl] = useState(null);
//   const [openModal, setOpenModal] = useState(false);

//   const handleChange = async (_, value) => {
//     if (!value) return;

//     if (value === 'Custom') {
//       // Check if custom rule exists
//       if (!approvalSetting.custom_rule) {
//         // Open modal to configure the custom rule if it doesn't exist
//         setOpenModal(true);
//       } else {
//         // Update the rule type to Custom and ensure default rule is false
//         const approvalSettingPayload = {
//           endPoint: 'approval_setting',
//           id: approvalSetting.id,
//           localUpdataData: {
//             ...approvalSetting,
//             apply_default_rule: false
//           },
//           data: {
//             apply_default_rule: false
//           }
//         };
//         await dispatch(updateApprovalSettingAsync(approvalSettingPayload));
//         setRuleType('Custom');
//       }
//     } else if (value === 'Default') {
//       // Update the rule type to Default and clear custom rule
//       const approvalSettingPayload = {
//         endPoint: 'approval_setting',
//         id: approvalSetting.id,
//         localUpdataData: {
//           ...approvalSetting,
//           apply_default_rule: true
//         },
//         data: {
//           apply_default_rule: true
//         }
//       };
//       await dispatch(updateApprovalSettingAsync(approvalSettingPayload));
//       setRuleType('Default');
//     }
//   };

//   const handleInfoClick = (event) => {
//     event.stopPropagation(); // Stop propagation to prevent ruleType change
//     setAnchorEl(event.currentTarget);
//   };

//   const handlePopoverClose = () => {
//     setAnchorEl(null);
//   };

//   const handleModal = (event) => {
//     if (event) event.stopPropagation(); // Stop propagation to prevent ruleType change
//     setOpenModal(!openModal);
//   };

//   const documentName = useMemo(() => {
//     const document = documents.find(
//       (doc) => doc.entity === approvalSetting.entity
//     );
//     return document ? document.name : 'Unknown Document';
//   }, [documents, approvalSetting]);

//   const isPopoverOpen = Boolean(anchorEl);
//   const popoverId = isPopoverOpen ? 'info-popover' : undefined;

//   return (
//     <>
//       <TableRow>
//         <TableCell>{documentName}</TableCell>
//         <TableCell>
//           <ToggleButtonGroup
//             color="primary"
//             value={ruleType}
//             exclusive
//             onChange={handleChange}
//             size="small"
//             aria-label="Approval Rule"
//           >
//             <ToggleButton value="Default">
//               <Stack direction="row" alignItems="center" spacing={0.5}>
//                 <InfoOutlinedIcon
//                   sx={{ fontSize: 17, cursor: 'pointer' }}
//                   onClick={handleInfoClick}
//                   aria-describedby={popoverId}
//                 />
//                 <Typography variant="body2">Default Rule</Typography>
//               </Stack>
//             </ToggleButton>
//             <ToggleButton value="Custom">
//               <Stack direction="row" alignItems="center" spacing={1}>
//                 <InfoOutlinedIcon
//                   sx={{ fontSize: 17, cursor: 'pointer' }}
//                   onClick={handleInfoClick}
//                   aria-describedby={popoverId}
//                 />
//                 <Typography variant="body2">Custom Rule</Typography>
//                 {approvalSetting?.custom_rule && (
//                   <SettingsIcon
//                     sx={{ fontSize: 17, cursor: 'pointer' }}
//                     onClick={handleModal}
//                     aria-label="settings"
//                   />
//                 )}
//               </Stack>
//             </ToggleButton>
//           </ToggleButtonGroup>
//         </TableCell>
//       </TableRow>
//       <CustomPopover
//         id={popoverId}
//         open={isPopoverOpen}
//         anchorEl={anchorEl}
//         onClose={handlePopoverClose}
//       >
//         <Box p={2} maxWidth={300}>
//           <Typography variant="body2">
//             Getting approval for this document is easy! Your admin, department
//             head, an approver, or anyone who can access it can give it a thumbs
//             up.
//           </Typography>
//         </Box>
//       </CustomPopover>
//       <CommonModal
//         open={openModal}
//         handleModal={handleModal}
//         title={'Configure Approval Rule'}
//         maxWidth="md"
//       >
//         <ApprovalForm
//           handleModal={handleModal}
//           setRuleType={setRuleType}
//           approvalSetting={approvalSetting}
//         />
//       </CommonModal>
//     </>
//   );
// };

// export default ApprovalTableRow;
