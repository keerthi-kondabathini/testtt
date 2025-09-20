import {
  Box,
  Button,
  Card,
  Container,
  Divider,
  Link,
  Typography,
  styled
} from '@mui/material';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Link as RouterLink } from 'react-router-dom';
import Logo from 'src/components/LogoSign';
import PhoneInputComponent from 'src/components/phoneAuth';
import useAuth from 'src/hooks/useAuth';
import useDomainInfo from 'src/hooks/useDomainDetector';
import {
  selectIsAuthenticated,
  selectWorkspaceName
} from 'src/slices/authSlice';
import { getWorkspaceAsync } from 'src/slices/publicSlice';
import JWTLogin from '../LoginJWT';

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

function LoginBasic() {
  const { t } = useTranslation();
  const { method } = useAuth();
  const { subdomain } = useDomainInfo();
  const dispatch = useDispatch();

  const isAuthenticated = useSelector(selectIsAuthenticated);
  const workspaceName = useSelector(selectWorkspaceName);

  const [phoneAuth, setPhoneAuth] = useState(false);
  const handleOnClick = () => {
    setPhoneAuth(true);
  };

  useEffect(() => {
    if (workspaceName || subdomain) {
      dispatch(getWorkspaceAsync(workspaceName || subdomain));
    }
  }, []);

  return (
    <>
      {isAuthenticated && <Navigate to={'/'} replace />}
      <Helmet>
        <title>Login - Basic</title>
      </Helmet>
      <MainContent>
        <TopWrapper>
          <Container maxWidth="sm">
            <Logo />
            <Card sx={{ mt: 3, mb: 2, px: 4, pt: 5, pb: 3 }}>
              <Box>
                <Typography
                  variant="h3"
                  sx={{
                    mb: 1
                  }}
                >
                  {t('Sign in')}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  fontWeight="normal"
                  sx={{
                    mb: 1
                  }}
                >
                  {t('Fill in the fields below to sign into your account.')}
                </Typography>
              </Box>
              {method === 'JWT' && <JWTLogin />}
              {/* {method === 'Auth0' && <Auth0Login />}
              {method === 'FirebaseAuth' && <FirebaseAuthLogin />}
              {method === 'Amplify' && <AmplifyLogin />} */}
              <Divider
                sx={{
                  mt: 4,
                  mb: 2
                }}
              >
                {t('or')}
              </Divider>
              <Box>
                {phoneAuth ? (
                  <PhoneInputComponent />
                ) : (
                  <Box sx={{ textAlign: 'center', marginTop: '15px' }}>
                    <Button
                      variant="outlined"
                      type="button"
                      onClick={handleOnClick}
                      sx={{ width: '100%', fontSize: '15px', padding: '12px' }}
                    >
                      Login with Phone Number-OTP
                    </Button>
                  </Box>
                )}
              </Box>
              <Box my={4}>
                <Typography
                  component="span"
                  variant="subtitle2"
                  color="text.primary"
                  fontWeight="bold"
                >
                  {t('Don’t have an account, yet?')}
                </Typography>{' '}
                <Link component={RouterLink} to="/register">
                  <b>Sign up here</b>
                </Link>
              </Box>
            </Card>
          </Container>
        </TopWrapper>
      </MainContent>
    </>
  );
}

export default LoginBasic;
