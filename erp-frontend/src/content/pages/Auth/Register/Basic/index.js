import {
  Alert,
  Box,
  Card,
  Container,
  Link,
  styled,
  Typography
} from '@mui/material';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Link as RouterLink } from 'react-router-dom';
import Logo from 'src/components/LogoSign';
import useAuth from 'src/hooks/useAuth';
import useDomainInfo from 'src/hooks/useDomainDetector';
import {
  selectIsAuthenticated,
  selectWorkspaceName
} from 'src/slices/authSlice';
import { getWorkspaceAsync } from 'src/slices/publicSlice';
import AmplifyRegister from '../RegisterAmplify';
import Auth0Register from '../RegisterAuth0';
import FirebaseAuthRegister from '../RegisterFirebaseAuth';
import JWTRegister from '../RegisterJWT';

const MainContent = styled(Box)(
  () => `
    height: 100%;
    display: flex;
    flex: 1;
    flex-direction: column;
`
);

const TopWrapper = styled(Box)(
  () => `
  display: flex;
  width: 100%;
  flex: 1;
  padding: 20px;
`
);

function RegisterBasic() {
  const { t } = useTranslation();
  const { method } = useAuth();
  const dispatch = useDispatch();
  const { subdomain } = useDomainInfo();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const workspaceName = useSelector(selectWorkspaceName);

  useEffect(() => {
    if (workspaceName || subdomain) {
      dispatch(getWorkspaceAsync(workspaceName || subdomain));
    }
  }, []);

  return (
    <>
      {isAuthenticated && <Navigate to={'/'} replace />}
      <Helmet>
        <title>Register - Basic</title>
      </Helmet>
      <MainContent>
        <TopWrapper>
          <Container maxWidth="sm">
            <Logo />
            <Card sx={{ mt: 3, mb: 2, px: 4, pt: 5, pb: 3 }}>
              <Box>
                <Typography variant="h3" sx={{ mb: 1 }}>
                  {t('Create account')}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={{ mb: 1 }}
                >
                  {t('Fill in the fields below to sign up for an account.')}
                </Typography>
              </Box>
              {method === 'Auth0' && <Auth0Register />}
              {method === 'FirebaseAuth' && <FirebaseAuthRegister />}
              {method === 'JWT' && <JWTRegister />}
              {method === 'Amplify' && <AmplifyRegister />}
              {/*  */}
              <Box mt={4}>
                <Typography
                  component="span"
                  variant="subtitle2"
                  color="text.primary"
                  fontWeight="bold"
                >
                  {t('Already have an account?')}
                </Typography>{' '}
                <Link component={RouterLink} to="/login">
                  <b>{t('Sign in here')}</b>
                </Link>
              </Box>
            </Card>
            <Alert severity="warning">
              {t(
                'Learn how to switch between auth methods by reading the section we’ve prepared in the documentation.'
              )}
            </Alert>
          </Container>
        </TopWrapper>
      </MainContent>
    </>
  );
}

export default RegisterBasic;
