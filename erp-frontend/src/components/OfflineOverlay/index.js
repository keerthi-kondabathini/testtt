import React, { useEffect, useState } from 'react';
import { Backdrop, Button, Typography } from '@mui/material';
import useNetworkStatus from 'src/hooks/useNetworkStatus';
import { RiWifiOffFill } from '@remixicon/react';

const OfflineOverlay = () => {
  const isOnline = useNetworkStatus();
  const [showOverlay, setShowOverlay] = useState(false);

  // Debounce network status change
  useEffect(() => {
    let timeout;
    if (!isOnline) {
      timeout = setTimeout(() => setShowOverlay(true), 300);
    } else {
      setShowOverlay(false);
    }
    return () => clearTimeout(timeout);
  }, [isOnline]);

  // Disable scrolling and interactions when offline
  useEffect(() => {
    if (!isOnline) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isOnline]);

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <Backdrop
      open={showOverlay}
      style={{
        zIndex: 100000000000,
        color: '#fff',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        transition: 'opacity 0.5s ease'
      }}
    >
      <RiWifiOffFill fontSize={36} />
      <Typography variant="h4" gutterBottom>
        You Are Offline
      </Typography>
      <Typography variant="body1" gutterBottom>
        Please check your internet connection and try again.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        onClick={handleRefresh}
        style={{ marginTop: 16 }}
      >
        Refresh
      </Button>
    </Backdrop>
  );
};

export default OfflineOverlay;
