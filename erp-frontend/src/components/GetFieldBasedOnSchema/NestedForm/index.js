import React, { useMemo, useState } from 'react';
import Typography from '@mui/material/Typography';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  Grid,
  useTheme
} from '@mui/material';
import NestedTableForm from './NestedTableForm';
import { getFieldOptions } from 'src/utils/getFieldOptions';
import { capitalizeAndRemoveChar } from 'src/services/commonService';
import NestedGridItem from './NestedGridItem';
import { useFormikContext } from 'formik';
import ImportTable from 'src/components/ImportTable';
import { useSelector } from 'react-redux';
import { selectDynamicPageConfig } from 'src/slices/dynamicSlice';

const NestedForm = ({
  fieldName,
  schema,
  value,
  name,
  touched,
  error,
  entitySetting
}) => {
  const theme = useTheme();
  const { setFieldValue } = useFormikContext();
  const [openImportModal, setImportModal] = useState(false);
  const { entity } = useSelector(selectDynamicPageConfig);
  const handleImportData = (importData) => {
    setFieldValue(name, importData);
    setImportModal(!openImportModal);
  };
  const { itemSchema, itemTableHeads } = useMemo(() => {
    let itemSchema = {};
    if (schema?.[fieldName]?.instance === 'Object') {
      itemSchema = schema?.[fieldName].schema;
    } else {
      itemSchema = schema[fieldName]?.$embeddedSchemaType?.schema?.paths || {};
    }
    const itemTableHeads = Object.keys(itemSchema).filter((key) => {
      let options = getFieldOptions(key, itemSchema);
      return key !== '_id' && key !== 'id' && !options?.hidden;
    });

    return {
      itemSchema,
      itemTableHeads
    };
  }, [fieldName, schema]);
  return (
    <>
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ pb: 0 }}>
          <CardHeader
            sx={{ background: theme.colors.alpha.black[5] }}
            title={
              <Typography variant="h5" textTransform={'capitalize'}>
                {capitalizeAndRemoveChar(fieldName)}
              </Typography>
            }
            action={
              schema?.[fieldName]?.instance !== 'Object' && (
                <Button
                  size="small"
                  variant="text"
                  onClick={() => setImportModal(!openImportModal)}
                >
                  Bulk Action
                </Button>
              )
            }
          />
          <Divider />
          <CardContent>
            {schema?.[fieldName]?.instance === 'Object' ? (
              <Grid container spacing={1}>
                {itemTableHeads.map((itemTableHead) => (
                  <NestedGridItem
                    key={itemTableHead}
                    itemTableHead={itemTableHead}
                    name={`${fieldName}.${itemTableHead}`}
                    value={value[itemTableHead]}
                    schema={itemSchema}
                    entitySetting={entitySetting}
                    fieldName={fieldName}
                    touched={touched?.[itemTableHead]}
                    error={error?.[itemTableHead]}
                  />
                ))}
              </Grid>
            ) : (
              <NestedTableForm
                itemTableHeads={itemTableHeads}
                schema={itemSchema}
                entitySetting={entitySetting}
                value={value}
                fieldName={fieldName}
                touched={touched}
                error={error}
              />
            )}
          </CardContent>
        </Card>
      </Grid>
      {openImportModal && (
        <ImportTable
          open={openImportModal}
          handleModal={() => setImportModal(!openImportModal)}
          endPoint={entity}
          nestedSchema={itemSchema}
          onValidated={handleImportData}
        />
      )}
    </>
  );
};

export default NestedForm;
