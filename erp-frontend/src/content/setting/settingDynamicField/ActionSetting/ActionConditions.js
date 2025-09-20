import React from 'react';
import { FieldArray } from 'formik';
import {
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import ConditionFields from './ConditionFields';
const renderAddConditionButton = (push) => (
  <Box sx={{ alignSelf: 'start' }}>
    <Button
      size="small"
      onClick={() =>
        push({
          field_name: '',
          field_operator: '',
          field_value: '',
          field_join: ''
        })
      }
      startIcon={<AddIcon fontSize={'small'} />}
    >
      Add Condition
    </Button>
  </Box>
);
const ActionCondition = ({ conditionArr, path, entity = null }) => {
  return (
    <FieldArray name={path}>
      {({ push, remove }) => (
        <Stack rowGap={1}>
          {conditionArr.length === 0 && renderAddConditionButton(push)}

          {conditionArr.map((condition, conditionIndex) => (
            <Grid
              // border={1}
              // borderRadius={1}
              // borderColor={theme.palette.divider}
              container
              spacing={1.5}
              alignItems={'center'}
              key={conditionIndex}
            >
              <ConditionFields
                conditionPath={path}
                conditionIndex={conditionIndex}
                condition={condition}
                conditionArr={conditionArr}
                entity={entity}
              />
              <Grid item xs={1}>
                <Tooltip title="Remove Condition">
                  <IconButton onClick={() => remove(conditionIndex)}>
                    <DeleteForeverIcon />
                  </IconButton>
                </Tooltip>
              </Grid>

              {condition.field_join && (
                <Grid item xs={12}>
                  <Typography variant="subtitle1">
                    {condition.field_join}
                  </Typography>
                </Grid>
              )}

              {conditionIndex === conditionArr.length - 1 &&
                condition.field_join &&
                renderAddConditionButton(push)}
            </Grid>
          ))}
        </Stack>
      )}
    </FieldArray>
  );
};

export default ActionCondition;
