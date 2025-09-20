import PageTitleWrapper from 'src/components/PageTitleWrapper';
import Pageheader from './PageHeader';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  getSchemaAsync,
  refreshSchemaState,
  selectSchema
} from 'src/slices/schemaSlice';
import { useSelector } from 'react-redux';
import {
  refreshDynamicSliceState,
  selectFormConfig,
  setFormConfig
} from 'src/slices/dynamicSlice';
import {
  getCollectionSettingAsync,
  selectCollectionSetting
} from 'src/slices/settingSlice';
import { selectAppConfigData } from 'src/slices/appConfigSlice';

const getFieldWithObjectID = (schema, fieldNames) => {
  return fieldNames
    .filter((fieldName) => {
      if (schema[fieldName]?.instance === 'ObjectID') {
        return fieldName;
      }
      if (
        schema[fieldName]?.instance === 'Array' &&
        Array.isArray(schema[fieldName]?.options?.type) &&
        schema[fieldName]?.options?.type[0]?.ref
      ) {
        return fieldName;
      }
    })
    .join(' ');
};

const DynamicPage = ({
  endPoint,
  handleBack,
  activeStep,
  handleNext,
  steps
}) => {
  // const { endPoint } = useParams();
  const dispatch = useDispatch();
  const collectionSetting = useSelector(selectCollectionSetting);
  const schema = useSelector(selectSchema);
  const { companyEntitySettings } = useSelector(selectAppConfigData);
  const [title, setTitle] = useState(endPoint);
  const formConfig = useSelector(selectFormConfig);

  // Fetch necessary data when endPoint changes
  useEffect(() => {
    dispatch(
      getCollectionSettingAsync({
        endPoint: 'setting',
        query: { entity: endPoint }
      })
    );
    dispatch(getSchemaAsync({ endPoint }));
    return () => {
      // Reset formConfig and all related state when endPoint changes
      // setFormConfig(null);
      dispatch(refreshDynamicSliceState());
      dispatch(refreshSchemaState());
    };
  }, [endPoint]);

  // Update title when companyEntitySettings or endPoint changes
  useEffect(() => {
    if (companyEntitySettings && companyEntitySettings.length > 0) {
      const data = companyEntitySettings.find(
        (entitySetting) => entitySetting.entity_name === endPoint
      );
      if (data) {
        setTitle(data?.new_name !== '' ? data?.new_name : endPoint);
      } else {
        setTitle(endPoint);
      }
    }
  }, [companyEntitySettings, endPoint]);

  // Set up formConfig when schema and isCollection change
  useEffect(() => {
    if (schema) {
      const fieldNames =
        collectionSetting?.show_fields &&
        collectionSetting.show_fields.length > 0
          ? collectionSetting?.show_fields
          : Object.keys(schema);
      // const updatedFieldNames = fieldNames.filter(
      //   (fieldName) => !REMOVE_FIELDS.includes(fieldName)
      // );

      const fieldWithObjectID = getFieldWithObjectID(schema, fieldNames);
      dispatch(
        setFormConfig({
          fieldNames,
          fieldWithObjectID
        })
      );
      // dispatch(setStatus());
    }
  }, [schema]);
  return (
    <>
      {formConfig && (
        <>
          <PageTitleWrapper>
            <Pageheader
              schema={formConfig?.schema}
              fieldNames={formConfig?.fieldNames}
              endPoint={endPoint}
              title={title}
              handleBack={handleBack}
              activeStep={activeStep}
              handleNext={handleNext}
              steps={steps}
            />
          </PageTitleWrapper>
        </>
      )}
      {/* <Footer /> */}
    </>
  );
};

export default DynamicPage;
