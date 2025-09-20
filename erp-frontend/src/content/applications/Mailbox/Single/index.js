/* eslint-disable jsx-a11y/label-has-for */
/* eslint-disable jsx-a11y/accessible-emoji */
import { useEffect, useState, useRef, useMemo } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { format, formatDistance } from 'date-fns';
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  Tooltip,
  Typography,
  ListItemText,
  ListItem,
  Card,
  List,
  Menu,
  Button,
  TextField,
  lighten,
  styled
} from '@mui/material';
import { useDispatch, useSelector } from 'src/store';
import { getMail } from 'src/slices/mailbox';
import { emailRequestApi } from 'src/mocks/email';
import useAuth from 'src/hooks/useAuth';
import { useTranslation } from 'react-i18next';
import ArrowBackTwoToneIcon from '@mui/icons-material/ArrowBackTwoTone';
import ArchiveTwoToneIcon from '@mui/icons-material/ArchiveTwoTone';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import MarkEmailReadTwoToneIcon from '@mui/icons-material/MarkEmailReadTwoTone';
import MoreVertTwoToneIcon from '@mui/icons-material/MoreVertTwoTone';
import AttachFileTwoToneIcon from '@mui/icons-material/AttachFileTwoTone';
import ReplyTwoToneIcon from '@mui/icons-material/ReplyTwoTone';

import {
  selectedEmailIdData,
  clientEmailFullDataAsync,
  sentEmailToClientAsync
} from 'src/slices/emailSlice';

const IconButtonError = styled(IconButton)(
  ({ theme }) => `
     background: ${theme.colors.error.lighter};
     color: ${theme.colors.error.main};

     &:hover {
      background: ${lighten(theme.colors.error.lighter, 0.4)};
     }
`
);

const DividerWrapper = styled(Divider)(
  ({ theme }) => `
        height: 40px !important;
        margin: 0 ${theme.spacing(2)};
        align-self: center;
`
);

const Input = styled('input')({
  display: 'none'
});

const BoxContent = styled(Box)(
  ({ theme }) => `
      border-radius: ${theme.general.borderRadius};
      background: ${theme.colors.alpha.black[5]};
      font-size: ${theme.typography.pxToRem(15)};
`
);

const BoxReply = styled(Box)(
  ({ theme }) => `
      background: ${theme.colors.alpha.black[5]};
`
);
const EncodeDataFunctions = (data) => {
  const decodedMessage = atob(data);
  return decodedMessage;
};
function MailboxSingle() {
  const { user } = useAuth();
  const { t } = useTranslation();

  const [onMenuOpen, menuOpen] = useState(false);
  const moreRef = useRef(null);

  const openMenu = () => {
    menuOpen(true);
  };

  const closeMenu = () => {
    menuOpen(false);
  };

  const { mailboxCategory } = useParams();

  const { id } = useParams();
  const dispatch = useDispatch();
  const mailbox = useSelector(selectedEmailIdData);
  const [replyEmail, setReplyEMail] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const { categoryTag, labelTag } = useParams();

  const [extractedData, setExtractedData] = useState([]);

  const funModiefy = () => {
    const modifedData = [];

    for (const mailboxdata of mailbox?.messages) {
      const data = {};
      const { headers } = mailboxdata.payload;
      const regex = /^(.*)<(.*)>$/;

      for (const header of headers) {
        if (header.name === 'Subject') {
          data['subject'] = header.value;
        }
        if (header.name === 'From') {
          const match = header.value.match(regex);
          if (match) {
            const name = match[1].trim();
            const email = match[2];
            data['fromName'] = name;
            data['fromEmail'] = email;
          }
        }
        if (header.name === 'To' || header.name === 'Delivered-To') {
          const match = header.value.match(regex);
          if (match) {
            const name = match[1].trim();
            const email = match[2];
            data['toName'] = name;
            data['toEmail'] = email;
          }
        }
        if (header.name === 'Message-Id') {
          data['messageId'] = header.value;
        }
        if (header.name === 'Date') {
          data['date'] = header.value;
        }
      }
      modifedData.push(data);
    }
    setExtractedData(modifedData);
  };

  useEffect(() => {
    if (mailbox) {
      funModiefy();
    }
  }, [mailbox]);

  const handleBack = () => {
    if (categoryTag) {
      return navigate(
        `/${
          location.pathname.split('/')[1]
        }/applications/mailbox/${categoryTag}`
      );
    }

    if (labelTag) {
      return navigate(
        `/${
          location.pathname.split('/')[1]
        }/applications/mailbox/tag/${labelTag}`
      );
    }

    return navigate(`/client-emails`);
  };
  const handleEmailSend = async () => {
    try {
      const payload = {
        message: replyEmail,
        subject: extractedData[extractedData.length - 1].subject,
        from: extractedData[extractedData.length - 1].fromEmail,
        to: extractedData[extractedData.length - 1].toEmail,
        toName: extractedData[extractedData.length - 1].toName,
        fromName: extractedData[extractedData.length - 1].fromName,
        messageId: extractedData[extractedData.length - 1].messageId
      };
      const threadId = mailbox.threadId;
      await dispatch(sentEmailToClientAsync({ payload, threadId }));
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    dispatch(clientEmailFullDataAsync(id));
  }, [dispatch, id]);

  if (!mailbox?.messages?.length) {
    return <Typography variant="h6">No messages found.</Typography>;
  }

  return (
    <>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        px={3}
        sx={{
          pt: { lg: 3 }
        }}
        pb={3}
      >
        <Tooltip arrow placement="top" title={t('Go back')}>
          <IconButton
            color="primary"
            sx={{
              p: 1
            }}
            onClick={handleBack}
          >
            <ArrowBackTwoToneIcon />
          </IconButton>
        </Tooltip>

        <Box>
          <Tooltip arrow placement="top" title={t('Archive')}>
            <IconButton
              color="primary"
              sx={{
                ml: 1,
                p: 1
              }}
            >
              <ArchiveTwoToneIcon />
            </IconButton>
          </Tooltip>
          <Tooltip arrow placement="top" title={t('Delete')}>
            <IconButton
              color="primary"
              sx={{
                p: 1
              }}
            >
              <DeleteTwoToneIcon />
            </IconButton>
          </Tooltip>
          <Tooltip arrow placement="top" title={t('Mark as read')}>
            <IconButton
              color="primary"
              sx={{
                p: 1
              }}
            >
              <MarkEmailReadTwoToneIcon />
            </IconButton>
          </Tooltip>
          <IconButton
            color="primary"
            onClick={openMenu}
            ref={moreRef}
            sx={{
              ml: 1,
              p: 1
            }}
          >
            <MoreVertTwoToneIcon />
          </IconButton>
        </Box>
      </Box>
      <Divider />
      {extractedData.length > 0 && (
        <Typography
          sx={{
            py: 4,
            px: 10
          }}
          variant="h3"
        >
          {extractedData[0].subject}
        </Typography>
      )}
      {extractedData?.length > 0 &&
        mailbox.messages.map((mailboxData, index) => (
          <>
            <Box
              px={3}
              display="flex"
              alignItems="flex-start"
              justifyContent="space-between"
            >
              <Box display="flex" alignItems="center">
                <Avatar
                  sx={{
                    mr: 2
                  }}
                  alt={extractedData[index]?.fromName}
                  src={mailboxData?.from?.avatar}
                />
                <Box>
                  <Typography variant="h4" gutterBottom>
                    {extractedData[index]?.fromName}{' '}
                    <Typography
                      component="span"
                      variant="h5"
                      color="text.secondary"
                      fontWeight="normal"
                    >
                      ({extractedData[index]?.fromEmail})
                    </Typography>
                  </Typography>
                  <Typography
                    variant="h5"
                    color="text.secondary"
                    fontWeight="normal"
                  >
                    {t('to')} <span>{t('me')} </span>
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Typography
                  align="right"
                  variant="subtitle2"
                  color="text.primary"
                >
                  {/* {format(extractedData?.date, 'MMMM dd yyyy, h:mm:ss a')} */}
                  {extractedData[index]?.date}
                </Typography>
                <Typography align="right" variant="subtitle1">
                  {/* {formatDistance(extractedData?.date, new Date(), {
              addSuffix: true
            })} */}
                </Typography>
              </Box>
            </Box>
            {mailboxData?.payload?.body?.size === 0 ? (
              mailboxData?.payload?.parts.map((data) => (
                <BoxContent
                  px={4}
                  py={3}
                  mt={3}
                  mb={4}
                  ml={10}
                  mr={3}
                  key={data?.partId}
                >
                  {data?.body?.data && ( // Check for data existence
                    // Consider using a library like js-base64 for validation
                    <div
                      dangerouslySetInnerHTML={{ __html: data.body.message }}
                    /> // Temporary solution, consider safer approach below
                  )}
                </BoxContent>
              ))
            ) : (
              <BoxContent px={4} py={3} mt={3} mb={4} ml={10} mr={3}>
                <div
                  dangerouslySetInnerHTML={{
                    __html: mailboxData?.payload?.body?.message
                  }}
                />
              </BoxContent>
            )}
            <Divider sx={{ m: 2 }} />
          </>
        ))}

      <Divider />
      {extractedData.length > 0 && (
        <>
          <BoxReply px={3} py={4} display="flex" alignItems="flex-start">
            <Avatar alt={user?.name} src={user?.avatar} />
            <Box ml={2} flexGrow={1}>
              <Card>
                <Box px={3} pt={2}>
                  <Typography component="span" variant="subtitle1">
                    {t('Sending to')}:{' '}
                  </Typography>
                  <Typography
                    component="span"
                    variant="h5"
                    color="text.primary"
                    fontWeight="bold"
                  >
                    {extractedData[0]?.fromName}{' '}
                    <Typography
                      component="span"
                      variant="h5"
                      color="text.secondary"
                      fontWeight="normal"
                    >
                      {extractedData[0]?.fromEmail}{' '}
                    </Typography>
                  </Typography>
                  <TextField
                    sx={{
                      mt: 2
                    }}
                    fullWidth
                    multiline
                    minRows={4}
                    name="mail_reply"
                    variant="outlined"
                    placeholder={t('Write your reply here...')}
                    onChange={(e) => setReplyEMail(e.target.value)}
                  />
                </Box>
                <Box
                  px={3}
                  pb={3}
                  pt={2}
                  display="flex"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Box display="flex" alignItems="center">
                    <Button
                      startIcon={<ReplyTwoToneIcon />}
                      variant="contained"
                      onClick={handleEmailSend}
                    >
                      {t('Reply')}
                    </Button>
                    <DividerWrapper orientation="vertical" flexItem />
                    <Tooltip arrow placement="top" title={t('Insert an emoji')}>
                      <IconButton
                        sx={{
                          p: 1
                        }}
                        color="primary"
                      >
                        😀
                      </IconButton>
                    </Tooltip>
                    <Input
                      accept="image/*"
                      id="messenger-upload-file"
                      type="file"
                    />
                    <Tooltip arrow placement="top" title={t('Attach a file')}>
                      <label htmlFor="messenger-upload-file">
                        <IconButton color="primary" component="span">
                          <AttachFileTwoToneIcon />
                        </IconButton>
                      </label>
                    </Tooltip>
                  </Box>
                  <Tooltip arrow placement="top" title={t('Delete draft')}>
                    <IconButtonError
                      sx={{
                        p: 1
                      }}
                    >
                      <DeleteTwoToneIcon />
                    </IconButtonError>
                  </Tooltip>
                </Box>
              </Card>
            </Box>
          </BoxReply>
        </>
      )}

      <Menu
        disableScrollLock
        keepMounted
        anchorEl={moreRef.current}
        open={onMenuOpen}
        onClose={closeMenu}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
      >
        <List
          sx={{
            p: 1
          }}
          component="nav"
        >
          <ListItem button>
            <ListItemText
              primaryTypographyProps={{
                noWrap: true
              }}
              primary={t('Mark as read')}
            />
          </ListItem>
          <ListItem button>
            <ListItemText
              primaryTypographyProps={{
                noWrap: true
              }}
              primary={t('Mark as important')}
            />
          </ListItem>
          <ListItem button>
            <ListItemText
              primaryTypographyProps={{
                noWrap: true
              }}
              primary={t('Show similar emails')}
            />
          </ListItem>
          <ListItem button>
            <ListItemText
              primaryTypographyProps={{
                noWrap: true
              }}
              primary={t('Forward as attachment')}
            />
          </ListItem>
        </List>
      </Menu>
    </>
  );
}

export default MailboxSingle;
