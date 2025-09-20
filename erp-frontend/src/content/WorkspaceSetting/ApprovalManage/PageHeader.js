import { Button, Grid, Typography } from '@mui/material';

const PageHeader = ({ currentPage, handleApprovalPage }) => {
  return (
    <>
      <Grid container justifyContent="space-between" alignItems="center">
        <Grid item>
          <Typography variant="h3" component="h3" gutterBottom>
            Approval Management
          </Typography>
        </Grid>
        {currentPage === 'table' && (
          <Grid item>
            <Button
              sx={{
                mt: { xs: 2, sm: 0 }
              }}
              size="small"
              variant="outlined"
              onClick={() => handleApprovalPage('document')}
            >
              New Approval
            </Button>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default PageHeader;
