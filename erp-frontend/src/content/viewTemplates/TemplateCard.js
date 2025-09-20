import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Typography,
  useTheme
} from '@mui/material';

const TemplateCard = ({ template, onClick, selectedTemplate }) => {
  const theme = useTheme();

  return (
    <Card
      onClick={onClick}
      variant="outlined"
      sx={{
        minWidth: 100,
        maxWidth: 140,
        border:
          selectedTemplate?.id === template?.id &&
          `2px solid ${theme.palette.primary.main}`
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          height="60"
          sx={{
            objectFit: 'cover',
            backgroundPosition: 'center'
          }}
          // image={`https://placehold.co/200?text=${
          //   template?.content?.spec?.title || 'Template'
          // }`}
          image={`https://placehold.co/100x60?text=`}
          alt="template"
        />
        <CardContent sx={{ p: 1 }}>
          <Typography gutterBottom variant="body2" component="div">
            {/* {template?.content?.spec?.title} */}
            {template?.name}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default TemplateCard;
