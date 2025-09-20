
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Stack,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useDomainInfo from 'src/hooks/useDomainDetector';
import { requestApi } from 'src/mocks/request';
import { getCookie } from 'src/utils/cookie';

const icons = {
  ManifactureSvg: '/static/images/modules/ManifactureSvg.svg',
  FirebaseAuth: '/static/images/logo/firebase.svg',
  JWT: '/static/images/logo/jwt.svg',
  Amplify: '/static/images/logo/amplify.svg'
};

const useStyles = makeStyles((theme) => ({
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '16px'
  },
  centeredText: {
    flexGrow: 1, // Makes the text take up remaining space and center itself
    textAlign: 'center'
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: theme.shape.borderRadius,
    display: 'inline-block',
    height: 150,
    width: 150,
    boxShadow: theme.shadows[1],
    transition: 'all 0.3s cubic-bezier(.25,.8,.25,1)'
    // '&:hover': {
    //   boxShadow: '0 14px 28px rgba(0,0,0,0.25), 0 10px 10px rgba(0,0,0,0.22)'
    // }
  },

  selectedCard: {
    backgroundColor: '#fff',
    borderRadius: theme.shape.borderRadius,
    display: 'inline-block',
    height: 150,
    width: 150,
    transition: 'all 0.3s cubic-bezier(.25,.8,.25,1)',
    // Styles for selected card
    border: '1px solid #3B8F99',
    boxShadow: `0 3px 6px rgba(#3B8F99, 0.16), 0 3px 6px rgba(#3B8F99, 0.23)`
  },
  gridContainer: {
    justifyContent: 'center' // Center cards horizontally
  }
}));

const ModulesWorkSpace = () => {
  const classes = useStyles();
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [selectedModules, setSelectedModules] = useState([]);

  const { subdomain, domain, tld } = useDomainInfo();

  const fetchModulesData = async () => {
    const endPoint = 'modules';
    const response = await requestApi.getData({ endPoint });
    const { data } = response;
    console.log(response);
    setModules(data);
  };

  const handleCardSelect = (cardId) => {
    const isSelected = selectedModules.includes(cardId);
    if (isSelected) {
      // If the card is already selected, remove it
      const updatedModules = selectedModules.filter((id) => id !== cardId);
      setSelectedModules(updatedModules);
    } else {
      // If the card is not selected, add it
      setSelectedModules((prev) => [...prev, cardId]);
    }
  };

  const handleSubmit = async () => {
    // todo : make sure we set the workspace and token cookies and navigate to correct sub domain
    // let token =
    //   typeof window !== 'undefined' &&
    //   localStorage.getItem(process.env.REACT_APP_ACCESS_TOKEN);
    // let workspace =
    //   typeof window !== 'undefined' && localStorage.getItem('workspace');

    // if (!subdomain && domain === 'erpz') {
    //   localStorage.setItem(process.env.REACT_APP_ACCESS_TOKEN, token);
    //   localStorage.setItem('workspace', workspace);
    // }
    const workspace = getCookie('workspace')
    if (workspace) {
      if (domain === 'localhost' || subdomain === 'staging') {
        navigate('/');
      } else {
        const redirectTo = `${workspace}.${domain}.${tld}`;
        window.location.href = `https://${redirectTo}/`;
      }
    } else {
      navigate('/login');
    }
  };

  useEffect(() => {
    fetchModulesData();
  }, []);

  return (
    <>
      <Box sx={{ width: '100%', height: '100vh' }}>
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

        <Stack gap={2} sx={{ mt: 10, ml: '4rem' }}>
          <Typography>
            <Typography color="blue" component="span">
              Handpicked solutions,{' '}
            </Typography>
            ready to take your business to the next level.
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
            {modules && modules?.map((value) => (
              <Card
                key={value.id}
                className={
                  selectedModules.includes(value.id)
                    ? classes.selectedCard
                    : classes.card
                }
                onClick={(e) => handleCardSelect(value.id)}
              >
                <CardMedia
                  component="img"
                  height="60px"
                  contained
                  image={icons.ManifactureSvg}
                  alt="green iguana"
                  sx={{ marginTop: 2, objectFit: 'contain', opacity: '60%' }}
                />
                <CardContent
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    width: '100%'
                  }}
                >
                  <Typography variant="h6" sx={{ textAlign: 'center' }}>
                    {value.name}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Box>
          <Box
            sx={{
              width: '100%',
              my: 4,
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <Button
              size="small"
              sx={{ paddingX: 4 }}
              variant="contained"
              onClick={handleSubmit}
            >
              Continue
            </Button>
          </Box>
        </Stack>
      </Box>
    </>
  );
};

export default ModulesWorkSpace;
