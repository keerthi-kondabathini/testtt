import { Autocomplete, Drawer, Skeleton } from '@mui/material';
import AddOptions from './AddOptions';
import CommonModal from 'src/components/CommonModal.js';
import useAutocompleteLogic from './useAutoCompleteLogic';
import { getNestedValue } from 'src/utils/getNestedValue';

const DTAutocomplete = ({
  fieldName,
  itemTableHead,
  label,
  name,
  isMultiple,
  value,
  schema,
  onChange,
  placeholder = '',
  fieldQuery = {},
  entitySetting,
  size = 'medium',
  onBlur = () => {},
  error,
  touched,
  required = false,
  readOnly = false,
  disabled = false
}) => {
  const {
    options,
    query,
    drawerOpen,
    openModal,
    fieldShow,
    refEntity,
    selectedInputValue,
    handleDrawer,
    handleModal,
    setOptions,
    handleQueryChange,
    handOnOpen,
    handleFilterOption,
    handleChange,
    handleRenderOption,
    handleRenderInput
  } = useAutocompleteLogic({
    fieldName,
    itemTableHead,
    schema,
    isMultiple,
    value,
    fieldQuery,
    entitySetting,
    onChange,
    onBlur,
    error,
    touched,
    required,
    label,
    name,
    readOnly,
    placeholder
  });
  if (!fieldShow)
    return (
      <Skeleton
        variant="rounded"
        width="100%"
        // height={itemTableHead ? 40 : 56}
        height={40}
      />
    );
  return (
    <>
      <Autocomplete
        fullWidth
        selectOnFocus
        size={size}
        freeSolo
        disabled={disabled}
        filterOptions={handleFilterOption}
        multiple={isMultiple}
        disableCloseOnSelect={isMultiple}
        options={options}
        filterSelectedOptions={isMultiple ? true : false}
        value={value || (isMultiple ? [] : null)}
        inputValue={query}
        onOpen={handOnOpen}
        onChange={handleChange}
        onInputChange={handleQueryChange}
        getLimitTagsText={(more) => `+${more}`}
        limitTags={2}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => {
          if (option?.inputValue) {
            return option.inputValue;
          }
          return getNestedValue(option, fieldShow);
        }}
        getOptionKey={(option) => option?.id}
        renderOption={handleRenderOption}
        renderInput={handleRenderInput}
      />

      <Drawer anchor="right" open={drawerOpen} onClose={() => handleDrawer()}>
        <AddOptions
          entity={refEntity}
          handleDrawer={() => handleDrawer()}
          inputValue={selectedInputValue.current}
          isModal={openModal}
          fieldShow={fieldShow}
          handleValue={(createdOption) =>
            onChange(isMultiple ? [...value, createdOption] : createdOption)
          }
          setOptions={setOptions}
        />
      </Drawer>
      <CommonModal
        open={openModal}
        handleModal={handleModal}
        title={`Add ${refEntity}`}
        isForm={true}
      >
        <AddOptions
          entity={refEntity}
          handleDrawer={() => handleDrawer()}
          handleModal={handleModal}
          inputValue={selectedInputValue.current}
          isModal={openModal}
          fieldShow={fieldShow}
          handleValue={(createdOption) =>
            onChange(isMultiple ? [...value, createdOption] : createdOption)
          }
          setOptions={setOptions}
        />
      </CommonModal>
    </>
  );
};

export default DTAutocomplete;
