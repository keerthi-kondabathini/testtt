import {
  Box,
  IconButton,
  Tooltip,
  alpha,
  styled,
  tooltipClasses,
  useTheme
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import ExitToAppIcon from '@mui/icons-material/ExitToApp';

const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.colors.alpha.black[100],
    color: theme.palette.getContrastText(theme.colors.alpha.black[100]),
    boxShadow: theme.shadows[24],
    fontWeight: 'bold',
    fontSize: theme.typography.pxToRem(12)
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.colors.alpha.black[100]
  }
}));

function SidebarFooter() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      sx={{ height: 60 }}
      display="flex"
      alignItems="center"
      gap={1}
      justifyContent="center"
    >
      <LightTooltip placement="top" arrow title={t('Exit Admin Console')}>
        <IconButton
          sx={{
            background: `${theme.colors.alpha.black[10]}`,
            color: `${theme.colors.alpha.black[70]}`,
            transition: `${theme.transitions.create(['all'])}`,

            '&:hover': {
              background: `${alpha(theme.colors.alpha.black[100], 0.2)}`,
              color: `${theme.colors.alpha.black[100]}`
            }
          }}
          to="/"
          component={RouterLink}
        >
          <ExitToAppIcon fontSize="small" />
        </IconButton>
      </LightTooltip>
    </Box>
  );
}

export default SidebarFooter;
