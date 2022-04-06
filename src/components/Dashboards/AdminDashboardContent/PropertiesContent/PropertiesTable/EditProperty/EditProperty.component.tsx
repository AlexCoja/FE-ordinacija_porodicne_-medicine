import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import { useEditProperty } from './hook';

/* Types */
import { EditPropertyTypes } from './EditProperty.type';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  DESCRIPTION_PLACEHOLDER,
  MAIN_TITLE,
  SAVE_BUTTON_PLACEHOLDER,
  SUBTITLE,
  VALUES_PLACEHOLDER
} from './EditProperty.constants';

/*  Styles  */
import EditPropertyStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './EditProperty.styles';
import { FormLabel, Slide } from '@mui/material';

export const EditPropertyModal = ({
  isOpen,
  setIsEditModalOpen,
  editData,
  updateEntries
}: EditPropertyTypes) => {
  const { enqueueSnackbar } = useSnackbar();
  const [updateProperty, { data: updateData }] = useEditProperty();

  const [open, setOpen] = useState(false);
  const [updatedValue, setUpdatedValue] = useState('');
  const [updateDescription, setUpdatedDescription] = useState('');

  const handleOnModalClose = () => {
    setOpen(false);
    setIsEditModalOpen(false);
  };

  const handleOnValueChange = (e: any) => {
    setUpdatedValue(e.target.value);
  };

  const handleOnDescriptionChange = (e: any) => {
    setUpdatedDescription(e.target.value);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (updateData) {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 2000,
        TransitionComponent: Slide
      });

      updateEntries(updatedValue, updateDescription, editData.index);
      handleOnModalClose();
    }
  }, [updateData]);

  return (
    <EditPropertyStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <EditPropertyStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <EditPropertyStyles.MainTitleWrapper>
          <EditPropertyStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </EditPropertyStyles.MainTitle>
          <EditPropertyStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </EditPropertyStyles.Subtitle>
        </EditPropertyStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            value: '',
            description: '',
            submit: null
          }}
          validationSchema={Yup.object().shape({
            value: Yup.string().max(550),
            description: Yup.string().max(255)
          })}
          onSubmit={async (_values, { setErrors, setSubmitting }) => {
            try {
              setSubmitting(true);
              const dataForUpdate = {
                id: editData.id,
                value: updatedValue ? updatedValue : editData.value,
                description: updateDescription
                  ? updateDescription
                  : editData.description
              };
              updateProperty(dataForUpdate);
            } catch (err) {
              setErrors({ submit: err.message });
              setSubmitting(false);
            }
          }}
        >
          {({ handleBlur, handleSubmit }) => (
            <form noValidate onSubmit={handleSubmit}>
              <FormLabel>{'Value'}</FormLabel>
              <EditPropertyStyles.TextAreaField
                name="value"
                onBlur={handleBlur}
                onChange={handleOnValueChange}
                defaultValue={editData.value}
                placeholder={VALUES_PLACEHOLDER}
                maxRows={16}
                style={{
                  width: '100%',
                  paddingBottom: '30px',
                  marginBottom: '20px',
                  marginTop: '5px'
                }}
              />

              <FormLabel>{'Description'}</FormLabel>
              <EditPropertyStyles.TextAreaField
                name="description"
                onBlur={handleBlur}
                onChange={handleOnDescriptionChange}
                defaultValue={editData.description}
                placeholder={DESCRIPTION_PLACEHOLDER}
                maxRows={10}
                style={{
                  width: '100%',
                  paddingBottom: '30px',
                  marginBottom: '10px',
                  marginTop: '5px'
                }}
              />

              <EditPropertyStyles.AddNewUserButton
                sx={ButtonStyleOverride}
                disabled={
                  (updatedValue !== '' && updateDescription === '') ||
                  (updatedValue === '' && updateDescription !== '') ||
                  (updateData !== '' && updateDescription !== '')
                    ? false
                    : true
                }
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {SAVE_BUTTON_PLACEHOLDER}
              </EditPropertyStyles.AddNewUserButton>
            </form>
          )}
        </Formik>
      </EditPropertyStyles.DialogInnerWrapper>
    </EditPropertyStyles.DialogWrapper>
  );
};
