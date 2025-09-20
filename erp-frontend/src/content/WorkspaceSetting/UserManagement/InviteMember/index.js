import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import InviteByEmail from './InviteByEmail';
import InviteByLink from './InviteByLink';
import { useState } from 'react';
import { Stack } from '@mui/material';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ mt: 2 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}

const InviteMember = ({ handleOpenModal }) => {
  const [value, setValue] = useState(0);
  const [invitaionLink, setInvitaionLink] = useState();

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Typography variant="h4" mb={2}>
        Invite Members
      </Typography>
      <Stack py={0.5} borderBottom={1} borderTop={1} borderColor={'divider'}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Using Email Id" {...a11yProps(0)} />
          <Tab label="Using One-Time Link" {...a11yProps(1)} />
        </Tabs>
      </Stack>
      <CustomTabPanel value={value} index={0}>
        <InviteByEmail handleOpenModal={handleOpenModal} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <InviteByLink
          setInvitaionLink={setInvitaionLink}
          invitaionLink={invitaionLink}
          handleOpenModal={handleOpenModal}
        />
      </CustomTabPanel>
    </Box>
  );
};

export default InviteMember;
