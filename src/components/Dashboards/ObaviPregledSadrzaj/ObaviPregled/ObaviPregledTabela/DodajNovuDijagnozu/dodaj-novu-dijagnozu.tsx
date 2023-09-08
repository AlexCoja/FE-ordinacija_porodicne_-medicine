import { useEffect, useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';

/* Hooks */
import { useSnackbar } from 'notistack';
import { useDodajNovuDijagnozuHook } from './hooks';

/* Types */
import { DodajNovuDijagnozuTipovi } from './types';

/* Constants  */
import {
  BANNER_SUCCESS_MESSAGE,
  DATUM_ZAKAZIVANJA_VALIDACIJA,
  INPUT_PLACEHOLDER,
  MAIN_TITLE,
  SUBMIT_BUTTON_PLACEHOLDER,
  SUBTITLE
} from './constants';

/*  Styles  */
import NewAppointmentStyles, {
  ButtonStyleOverride,
  DialogWrapperStyleOverride,
  MainTitleStyleOverride,
  SubtitleStyleOverride
} from './styles';
import { Slide } from '@mui/material';

export const DodajNovuDijagnozu = ({
  isOpen,
  setIsNovaDijagnoza
}: DodajNovuDijagnozuTipovi) => {
  const { enqueueSnackbar } = useSnackbar();

  const [dodajNovuDijagnozu, { data: novaDijagnoza }] =
    useDodajNovuDijagnozuHook();

  const [open, setOpen] = useState(false);

  const handleOnModalClose = () => {
    setOpen(false);
    setIsNovaDijagnoza(false);
  };

  useEffect(() => {
    if (isOpen) {
      setOpen(true);
    }
  }, [isOpen]);

  useEffect(() => {
    if (novaDijagnoza) {
      enqueueSnackbar(BANNER_SUCCESS_MESSAGE, {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });

      setOpen(false);
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  }, [novaDijagnoza]);

  return (
    <NewAppointmentStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      keepMounted
      onClose={handleOnModalClose}
    >
      <NewAppointmentStyles.DialogInnerWrapper sx={DialogWrapperStyleOverride}>
        <NewAppointmentStyles.MainTitleWrapper>
          <NewAppointmentStyles.MainTitle
            variant="h2"
            sx={MainTitleStyleOverride}
          >
            {MAIN_TITLE}
          </NewAppointmentStyles.MainTitle>
          <NewAppointmentStyles.Subtitle
            variant="h5"
            color="text.secondary"
            fontWeight="normal"
            sx={SubtitleStyleOverride}
          >
            {SUBTITLE}
          </NewAppointmentStyles.Subtitle>
        </NewAppointmentStyles.MainTitleWrapper>

        <Formik
          initialValues={{
            naziv_dijagnoze: ''
          }}
          validationSchema={Yup.object().shape({
            naziv_dijagnoze: Yup.string().required(DATUM_ZAKAZIVANJA_VALIDACIJA)
          })}
          onSubmit={async (_values, { setSubmitting }) => {
            try {
              setSubmitting(true);
              dodajNovuDijagnozu(_values.naziv_dijagnoze);
            } catch (err) {
              setSubmitting(false);
            }
          }}
        >
          {({ handleBlur, handleChange, handleSubmit, values, errors }) => (
            <form noValidate onSubmit={handleSubmit}>
              <NewAppointmentStyles.Input
                placeholder={INPUT_PLACEHOLDER}
                name="naziv_dijagnoze"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.naziv_dijagnoze}
                style={{
                  width: '100%',
                  paddingBottom: '130px',
                  marginBottom: '10px'
                }}
              />

              <NewAppointmentStyles.AddNewTransactionButton
                sx={ButtonStyleOverride}
                disabled={errors.naziv_dijagnoze ? true : false}
                color="primary"
                type="submit"
                fullWidth
                size="large"
                variant="contained"
              >
                {SUBMIT_BUTTON_PLACEHOLDER}
              </NewAppointmentStyles.AddNewTransactionButton>
            </form>
          )}
        </Formik>
      </NewAppointmentStyles.DialogInnerWrapper>
    </NewAppointmentStyles.DialogWrapper>
  );
};
