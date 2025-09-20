import React from 'react';
import {
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select
} from '@mui/material';
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};
const SettingSelectBox = ({
  dataItem,
  setFieldValue,
  touched,
  handleBlur,
  errors
}) => {
  return (
    <>
      <Grid item xs={12} md={4}>
        <FormControl
          fullWidth
          error={Boolean(
            touched.data &&
              touched.data[index]?.entity_name &&
              errors.data &&
              errors.data[index]?.entity_name
          )}
        >
          <InputLabel id={`data_${index}_entity_name`}>Entity Name</InputLabel>
          <Select
            labelId={`data_${index}_entity_name`}
            value={dataItem.entity_name}
            onBlur={handleBlur}
            name={`data[${index}].entity_name`}
            label="Entity Name"
            onChange={(e) => {
              setFieldValue(`data[${index}].entity_name`, e.target.value);
            }}
            MenuProps={MenuProps}
          >
            {entityNames.length > 0 &&
              entityNames
                .filter(
                  (entityName) => !entityNameIsSelected(entityName, index)
                )
                .map((filteredEntityName, index) => (
                  <MenuItem
                    key={`filteredEntityName_${index}`}
                    value={filteredEntityName}
                  >
                    {filteredEntityName}
                  </MenuItem>
                ))}
          </Select>
          <FormHelperText>
            {touched.data &&
              touched.data[index]?.entity_name &&
              errors.data &&
              errors.data[index]?.entity_name}
          </FormHelperText>
        </FormControl>
      </Grid>
    </>
  );
};

export default SettingSelectBox;
