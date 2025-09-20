import { Box, Card, Grid, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { requestApi } from 'src/mocks/request';
import TemplateCard from './TemplateCard';

const ViewTemplates = () => {
  const { t } = useTranslation();
  const [templates, setTemplates] = useState([]);

  useEffect(async () => {
    let payLoad = {
      endPoint: 'view_template',
      pagination: true
    };
    const res = await requestApi.getData(payLoad);
    setTemplates(res?.data?.data);
    console.log(res);
  }, []);

  const groupedTemplates = templates?.reduce((acc, template) => {
    const { entity } = template;
    if (!entity) return acc;
    if (!acc[entity]) {
      acc[entity] = [];
    }
    acc[entity].push(template);
    return acc;
  }, {});

  return (
    <>
      <Box>
        <Typography variant="h4" sx={{ mb: 2 }}>
          {t('View Template Management')}
        </Typography>
      </Box>
      <Card sx={{ p: 2 }}>
        <Grid container spacing={2}>
          {Object?.keys(groupedTemplates)?.map((entity) => (
            <Grid item xs={12} key={entity}>
              <Typography variant="body1" sx={{ mb: 2 }}>
                {entity}
              </Typography>
              <Stack gap={2} direction={'row'}>
                {groupedTemplates[entity]?.map((template) => (
                  <TemplateCard key={template?.id} template={template} />
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Card>
    </>
  );
};

export default ViewTemplates;
