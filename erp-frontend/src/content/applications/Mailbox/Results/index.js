import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Divider, Pagination, Box, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'src/store';
import { getMails } from 'src/slices/mailbox';
import ResultsActionBar from './ResultsActionBar';
import ResultsItem from './ResultsItem';
import { useTranslation } from 'react-i18next';
import {
  clientEmailSelectedData,
  clientUserEmailAsync,
  selectedUserEmails,
  selectedClientData,
  clientEmailAsync,
  selectedClient,
  setClientEmail
} from 'src/slices/emailSlice';

function MailboxResults() {
  const params = useParams();
  const dispatch = useDispatch();
  const { mails } = useSelector((state) => state.mailbox);
  const [selectedMails, setSelectedMails] = useState([]);
  const clientData = useSelector(clientEmailSelectedData);

  const userEmails = useSelector(selectedUserEmails);
  // console.log('from user', clientData);
  const { t } = useTranslation();

  const handleSelectAllMails = () => {
    setSelectedMails(mails.allIds.map((mailboxCategory) => mailboxCategory));
  };

  const handleDeselectAllMails = () => {
    setSelectedMails([]);
  };

  const handleSelectOneMail = (mailboxCategory) => {
    setSelectedMails((prevSelectedMails) => {
      if (!prevSelectedMails.includes(mailboxCategory)) {
        return [...prevSelectedMails, mailboxCategory];
      }

      return prevSelectedMails;
    });
  };
  // console.log(selectedMails);

  const handleDeselectOneMail = (mailboxCategory) => {
    setSelectedMails((prevSelectedMails) =>
      prevSelectedMails.filter((id) => id !== mailboxCategory)
    );
  };
  const handleSelectDataType = (data) => {
    if (data?.type === 'company') {
      return data.company;
    } else if (data?.type === 'people') {
      return data.people;
    } else {
      return null;
    }
  };
  useEffect(() => {
    dispatch(getMails(params));
  }, [dispatch, params]);
  const handlePagination = () => {
    const filterdData = handleSelectDataType(clientData);
    const data = {
      query: filterdData?.email,
      perPageResult: '10',
      nextPageToken: userEmails?.nextPageToken ? userEmails.nextPageToken : ''
    };

    dispatch(clientUserEmailAsync(data));
  };
  useEffect(() => {
    const filterdData = handleSelectDataType(clientData);

    const data = {
      query: filterdData?.email,
      perPageResult: '10',
      nextPageToken: ''
    };

    dispatch(clientUserEmailAsync(data));
  }, [dispatch, clientData]);

  return (
    <Box>
      <ResultsActionBar
        onDeselectAll={handleDeselectAllMails}
        onSelectAll={handleSelectAllMails}
        selectedMails={selectedMails.length}
        mails={mails.allIds.length}
      />
      <Divider />

      {userEmails?.threads?.length === 0 && (
        <Typography
          sx={{
            py: 5
          }}
          variant="h3"
          fontWeight="normal"
          color="text.secondary"
          align="center"
        >
          {t('There are no messages in this category')}
        </Typography>
      )}

      {userEmails?.threads?.length > 0 &&
        userEmails?.threads?.map((mailboxCategory) => (
          <ResultsItem
            mailbox={mailboxCategory}
            key={mailboxCategory.id}
            onDeselect={() => handleDeselectOneMail(mailboxCategory)}
            onSelect={() => handleSelectOneMail(mailboxCategory)}
            selected={selectedMails.includes(mailboxCategory)}
            clientData={clientData}
          />
        ))}
      {userEmails?.threads?.length !== 0 && (
        <Box p={3} display="flex" justifyContent="center">
          <Pagination
            shape="rounded"
            size="large"
            count={userEmails?.totalPages}
            variant="outlined"
            color="primary"
            onChange={handlePagination}
          />
        </Box>
      )}
    </Box>
  );
}

export default MailboxResults;
