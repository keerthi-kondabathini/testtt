/* eslint-disable react/prop-types */
import {
  Box,
  Button,
  CardMedia,
  Grid,
  InputAdornment,
  LinearProgress,
  MenuItem,
  Modal,
  Stack,
  TextField,
  Typography,
  styled
} from '@mui/material';
import { ErrorMessage, Formik } from 'formik';
import { useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import CountrySelect from 'src/components/CountrySelect';
import { INDUSTRY_TYPE_ENUM } from 'src/constant/constant';
import useDomainInfo from 'src/hooks/useDomainDetector';
import { requestApi } from 'src/mocks/request';
import { createdWorkSpace } from 'src/slices/authSlice';
import { setCookie } from 'src/utils/cookie';
import * as Yup from 'yup';

const CustomTextField = styled(TextField)(({ theme }) => ({
  '& .MuiFormHelperText-root': {
    fontSize: '12px',
    fontWeight: '300'
  }
}));

const icons = {
  CreateWorkSpace: '/static/images/modules/CreateWorkSpace-New.svg',
  FirebaseAuth: '/static/images/logo/firebase.svg',
  JWT: '/static/images/logo/jwt.svg',
  Amplify: '/static/images/logo/amplify.svg'
};

const validationSchema = Yup.object().shape({
  name: Yup.string().required('Company name is required'),
  domainName: Yup.string()
    .matches(
      /^[a-zA-Z0-]+$/,
      'Domain Name only contain alphabets and hyphen (-).'
    )
    .required('required field'),
  employeeCount: Yup.number()
    .typeError('Must be a number')
    .required('required field'),
  countryCode: Yup.string().required('required field'),
  industry: Yup.string().required('required field')
});

const CreateWorkSpace = ({ workSpaceShow, setShowSelectModules }) => {
  const dispatch = useDispatch();

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [isDomainValid, setIsDomainValid] = useState(true);
  const [loadingMessage, setLoadingMessage] = useState('');

  const { subdomain, domain, tld } = useDomainInfo();

  const handleFetchOption = useCallback(async () => {
    try {
      const response = await requestApi.getDomain({
        name: query
      });
      setIsDomainValid(response?.status === 201 ? false : true);
    } catch (error) {
      console.error(error);
    }
  }, [query]);

  useEffect(() => {
    let clearTime = setTimeout(() => {
      handleFetchOption();
    }, 500);
    return () => {
      clearTimeout(clearTime);
    };
  }, [query, handleFetchOption]);

  const handleOnSubmit = async (values) => {
    let companyData = { ...values };
    delete companyData.domainName;
    delete companyData.company;

    try {
      setLoading(true);
      // setLoadingMessage('Creating company...');
      // const endPoint = 'company';
      // const companyResp = await requestApi.createData({
      //   endPoint,
      //   data: companyData
      // });

      setLoadingMessage('Creating workspace...');
      // if (companyResp.status === 'SUCCESS') {
      // const endPoint = 'workspace';
      // const data = {
      //   name: values.domainName,
      //   company: companyResp?.data?.id
      // };
      const endPoint = 'workspace';
      const data = {
        name: values.domainName,
        company: companyData
      };
      const workspaceResp = await requestApi.createData({ endPoint, data });
      console.log(workspaceResp, 'workspace created');
      if (workspaceResp.status === 'SUCCESS') {
        dispatch(createdWorkSpace(workspaceResp?.data));
        setLoadingMessage('Done');
        console.log(
          domain,
          'domain',
          workspaceResp?.data?.name,
          '<--workspace name'
        );
        if (domain === 'localhost') {
          localStorage.setItem('workspace', workspaceResp?.data?.name);
        } else {
          setCookie('workspace', workspaceResp?.data?.name, 10);
        }
        setTimeout(() => {
          setShowSelectModules(true);
        }, 2000);
      }
      // }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box sx={{ background: '#F0F0F0', width: '100%', height: '100vh' }}>
        <Grid container>
          <Grid item xs={6}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                height: '100vh'
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                gap={2}
                sx={{ position: 'absolute', left: 40, top: 20 }}
              >
                <Box
                  sx={{
                    width: '6px',
                    height: '30px',
                    background: '#c5d9ff',
                    borderRadius: '4px'
                  }}
                ></Box>
                <Typography variant="h3" color="darkblue">
                  WorkSpace Settings
                </Typography>
              </Stack>
              <CardMedia
                component="img"
                height="426.37"
                width="500"
                contained
                image={icons.CreateWorkSpace}
                alt="create workspace cover image"
                sx={{
                  objectFit: 'contain',
                  borderRadius: 4
                }}
              />
              <Typography>
                It seems you do not have a workspace, you can create it just in
                one go, <Typography color="blue">lets make one!</Typography>
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={6}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                height: '100vh',
                width: '100%'
              }}
            >
              <Formik
                initialValues={{
                  name: '',
                  domainName: '',
                  employeeCount: '',
                  countryCode: '',
                  industry: '',
                  company: ''
                }}
                validationSchema={validationSchema}
                onSubmit={(values, { setSubmitting }) => {
                  console.log('Submitting values', values);
                  handleOnSubmit(values);
                  setSubmitting(false);
                }}
              >
                {({
                  values,
                  errors,
                  handleBlur,
                  handleChange,
                  setFieldValue,
                  handleSubmit,
                  touched
                }) => (
                  <>
                    <form onSubmit={handleSubmit}>
                      <Stack
                        gap={2}
                        sx={{
                          background: '#fff',
                          width: '460px',
                          borderRadius: '8px'
                        }}
                        padding={3}
                      >
                        <Typography
                          sx={{ textAlign: 'center' }}
                          variant="h4"
                          gutterBottom
                        >
                          Company Details
                        </Typography>

                        {/* // ^ CREATE WORKSPACE */}

                        {workSpaceShow && (
                          <>
                            <CustomTextField
                              fullWidth
                              label="Company Name"
                              type="string"
                              name="name"
                              value={values.name}
                              onBlur={handleBlur}
                              onChange={handleChange}
                              error={Boolean(touched.name && errors.name)}
                              helperText={touched.name && errors.name}
                            />

                            <CustomTextField
                              fullWidth
                              label="Domain Name"
                              type="string"
                              name="domainName"
                              value={values.domainName}
                              onBlur={handleBlur}
                              onChange={(e) => {
                                handleChange(e);
                                setQuery(e.target.value);
                              }}
                              error={Boolean(
                                touched.domainName && errors.domainName
                              )}
                              helperText={
                                <>
                                  <Typography
                                    color={
                                      errors.domainName ? 'red' : 'GrayText'
                                    }
                                    fontSize={12}
                                  >
                                    {errors.domainName
                                      ? errors.domainName
                                      : 'Ready to Streamline Your Business? Your ERP Awaits at'}
                                  </Typography>
                                  <Typography
                                    color={!isDomainValid ? 'red' : 'blue'}
                                    fontSize={12}
                                    fontWeight={600}
                                  >
                                    {values.domainName}.erpz.in{' '}
                                    {!isDomainValid &&
                                      '(This domain already exists)'}
                                  </Typography>
                                </>
                              }
                              InputProps={{
                                endAdornment: (
                                  <InputAdornment position="end">
                                    <Typography
                                      color="blue"
                                      fontSize={12}
                                      fontWeight={600}
                                    >
                                      .erpz.in
                                    </Typography>
                                  </InputAdornment>
                                )
                              }}
                            />

                            <CustomTextField
                              fullWidth
                              label="Number of Employees"
                              type="Number"
                              name="employeeCount"
                              value={values.employeeCount}
                              onBlur={handleBlur}
                              onChange={handleChange}
                              error={Boolean(
                                touched.employeeCount && errors.employeeCount
                              )}
                              helperText={
                                touched.employeeCount && errors.employeeCount
                              }
                            />

                            <CountrySelect
                              fullWidth
                              label="Country"
                              type="string"
                              name="countryCode"
                              value={values.countryCode}
                              onBlur={handleBlur}
                              onChange={(value) =>
                                setFieldValue('countryCode', value)
                              }
                              error={Boolean(
                                touched.countryCode && errors.countryCode
                              )}
                              helperText={
                                touched.countryCode && errors.countryCode
                              }
                            />

                            <CustomTextField
                              type="string"
                              fullWidth
                              select
                              label="Type of Business"
                              name="industry"
                              value={values.industry}
                              onBlur={handleBlur}
                              onChange={handleChange}
                              variant="outlined"
                              error={Boolean(
                                touched.industry && errors.industry
                              )}
                              helperText={touched.industry && errors.industry}
                            >
                              {Object.keys(INDUSTRY_TYPE_ENUM).map((key) => (
                                <MenuItem
                                  key={key}
                                  value={INDUSTRY_TYPE_ENUM[key]}
                                >
                                  {key}
                                </MenuItem>
                              ))}
                            </CustomTextField>

                            <ErrorMessage
                              name="industry"
                              component="div"
                              className="error"
                            />

                            <Stack direction="row" gap={2} paddingTop={2}>
                              <Button fullWidth variant="outlined">
                                Configure
                              </Button>
                              <Button
                                fullWidth
                                variant="contained"
                                type="submit"
                              >
                                Quick Create
                              </Button>
                            </Stack>
                          </>
                        )}
                      </Stack>
                    </form>
                  </>
                )}
              </Formik>
            </Box>
          </Grid>
        </Grid>
      </Box>

      {/* Quick Create Loading Info Modal */}
      {loading && (
        <Modal open={loading} onClose={() => setLoading((prev) => !prev)}>
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 400,
              bgcolor: 'background.paper',
              boxShadow: 24,
              borderRadius: '8px',
              p: 4
            }}
          >
            <Box sx={{ width: '100%' }}>
              <LinearProgress />
            </Box>
            <Typography marginTop={2} variant="body1">
              {loadingMessage}
            </Typography>
          </Box>
        </Modal>
      )}
    </>
  );
};

export default CreateWorkSpace;
