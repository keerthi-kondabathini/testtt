/* eslint-disable react/prop-types */
import {
  Box,
  Card,
  Divider,
  Grid,
  List,
  ListItem,
  ListItemText,
  Switch,
  Typography
} from '@mui/material';
import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

const NotificationSection = ({ section, handleChange }) => {
  const { title, subtitle, key, fields } = section;
  const { t } = useTranslation();

  return (
    <Grid item xs={12}>
      <Box pb={2}>
        <Typography variant="h3">{t(title)}</Typography>
        <Typography variant="subtitle2">{t(subtitle)}</Typography>
      </Box>
      <Card>
        <List>
          {fields?.map((field, index) => (
            <Fragment key={field?.name}>
              <ListItem sx={{ p: 3 }}>
                <ListItemText
                  primaryTypographyProps={{ variant: 'h5', gutterBottom: true }}
                  secondaryTypographyProps={{
                    variant: 'subtitle2',
                    lineHeight: 1
                  }}
                  primary={t(field?.primaryText)}
                  secondary={t(field?.secondaryText)}
                />
                <Switch
                  color="primary"
                  checked={field?.value}
                  onChange={(e) => handleChange(e, key)}
                  name={field?.name}
                />
              </ListItem>
              {index < fields.length - 1 && <Divider component="li" />}
            </Fragment>
          ))}
        </List>
      </Card>
    </Grid>
  );
};

export default NotificationSection;
