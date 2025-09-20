/* eslint-disable react/prop-types */
import { Grid } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { updateUserData } from 'src/slices/authSlice';
import NotificationSection from './NotificationSection';

const sections = [
  {
    title: 'Communication Preferences',
    subtitle: 'Choose what notifications you want to receive',
    key: 'communication',
    fields: [
      {
        name: 'whatsapp',
        primaryText: 'WhatsApp Alerts',
        secondaryText:
          'Stay informed! Enable alerts to receive notifications directly on WhatsApp'
      },
      {
        name: 'email',
        primaryText: 'Email Alerts',
        secondaryText:
          'Be in the loop on your terms. Enable Email alerts to receive updates conveniently'
      },
      {
        name: 'sms',
        primaryText: 'Sms Alerts',
        secondaryText:
          'Get notified faster! Turn on Sms alerts for important updates.'
      }
    ]
  },
  {
    title: 'Content Preferences',
    subtitle: '',
    key: 'newsletter',
    fields: [
      {
        name: 'newsletter',
        primaryText: 'Newsletter Subscription',
        secondaryText:
          'Receive email notifications related to your orders activity'
      }
    ]
  },
  {
    title: 'Task Notification Preferences',
    subtitle: '',
    key: '',
    fields: [
      {
        name: 'taskAssignment',
        primaryText: 'Task Assignment Notifications',
        secondaryText:
          'get alerts whenever a new task, ensuring you to stay up-to-date on your workload'
      },
      {
        name: 'taskCompletion',
        primaryText: 'Task Completion Notifications',
        secondaryText:
          'get alerts when specific tasks are completed, promoting transparency'
      },
      {
        name: 'approvalRequest',
        primaryText: 'Approval Request Notifications',
        secondaryText:
          'get alerts for approvals, whenever a new approval request requires your attention'
      }
    ]
  }
];

function NotificationsTab({ user }) {
  const dispatch = useDispatch();
  const [userSettings, setUserSettings] = useState(user?.settings);

  useEffect(() => {
    setUserSettings(user?.settings);
  }, []);

  const notificationSections = useMemo(
    () =>
      sections?.map((section) => {
        const fields = section?.fields?.map((field) => {
          if (Array.isArray(userSettings[section?.key])) {
            const setting = userSettings[section?.key].find(
              (s) => s[field.name] !== undefined
            );

            return {
              ...field,
              value: setting ? setting[field.name] : false
            };
          }
          return { ...field, value: userSettings[section?.key] };
        });
        return { ...section, fields };
      }),
    [userSettings]
  );

  console.log(notificationSections, 'notificationSections');
  console.log(userSettings, 'userSettings');

  const handleChange = (e, sectionKey) => {
    const { name, checked } = e.target;

    setUserSettings((prev) => {
      let updatedSettings;

      if (sectionKey === 'communication') {
        const communicationSettings = prev.communication || [];
        const updatedCommunication = communicationSettings.map((setting) => {
          // Check if the current setting contains the field's name
          if (Object.keys(setting)[0] === name) {
            return { [name]: checked };
          }
          return setting;
        });

        // Check if the setting exists, if not add it
        if (
          !communicationSettings.some(
            (setting) => Object.keys(setting)[0] === name
          )
        ) {
          updatedCommunication.push({ [name]: checked });
        }

        updatedSettings = { ...prev, communication: updatedCommunication };
      } else {
        updatedSettings = { ...prev, [name]: checked };
      }

      dispatch(updateUserData({ ...user, settings: updatedSettings }));
      return updatedSettings;
    });
  };

  return (
    <Grid container spacing={3}>
      {notificationSections?.map((section, index) => (
        <NotificationSection
          key={index}
          section={section}
          handleChange={handleChange}
        />
      ))}
    </Grid>
  );
}

export default NotificationsTab;
