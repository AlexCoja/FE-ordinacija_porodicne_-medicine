import { forwardRef, ReactElement, Ref, useEffect, useState } from 'react';
import { useMutation } from '@apollo/client';

/*  Hooks  */
import { useSnackbar } from 'notistack';

/* Types */
import { IzbrisiKorisnikTipovi } from './types';
import IZBRISI_ZAKAZANI_TERMIN from '@/graphql/mutations/izbrisiZakazaniTermin';

/* Constants */
import {
  BANNER_SUCCESS_MESSAGE,
  CANCEL_BUTTON,
  DELETE_BUTTON,
  TTILE
} from './constants';
import { PRAZNA_STATE_ZA_BRISANJE } from '../constants';

/* Styles  */
import DeleteAppointmentStyles from './styles';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Button, Slide, Typography } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import IZBRISI_KORISNIKA from '@/graphql/mutations/izbrisiKorisnika';

export const IzbrisiKorisnika = ({
  isOpen,
  id,
  setIzbrisiKorisnika
}: IzbrisiKorisnikTipovi) => {
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = useState(false);

  const [izbrisiKorisnika] = useMutation(IZBRISI_KORISNIKA, {
    onCompleted: () => {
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
    },
    onError: (error) => {
      enqueueSnackbar(error.message, {
        variant: 'error',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  });

  const Transition = forwardRef(function Transition(
    props: TransitionProps & { children: ReactElement<any, any> },
    ref: Ref<unknown>
  ) {
    return <Slide direction="down" ref={ref} {...props} />;
  });

  const handleOnClose = () => {
    setOpen(false);
    setIzbrisiKorisnika(PRAZNA_STATE_ZA_BRISANJE);
  };

  const handleIzbrisiTermin = () => {
    izbrisiKorisnika({ variables: { izbrisiKorisnikaId: id } });
  };

  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);

  return (
    <DeleteAppointmentStyles.DialogWrapper
      open={open}
      maxWidth="sm"
      fullWidth
      TransitionComponent={Transition}
      keepMounted
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        flexDirection="column"
        p={5}
      >
        <DeleteAppointmentStyles.AvatarError>
          <CloseIcon />
        </DeleteAppointmentStyles.AvatarError>

        <Typography
          align="center"
          sx={{
            py: 4,
            px: 6
          }}
          variant="h3"
        >
          {TTILE}
        </Typography>

        <Box>
          <Button
            variant="outlined"
            color="error"
            size="large"
            sx={{
              mx: 1
            }}
            onClick={handleOnClose}
          >
            {CANCEL_BUTTON}
          </Button>
          <DeleteAppointmentStyles.ButtonError
            onClick={handleIzbrisiTermin}
            size="large"
            sx={{
              mx: 1,
              px: 3
            }}
            variant="contained"
          >
            {DELETE_BUTTON}
          </DeleteAppointmentStyles.ButtonError>
        </Box>
      </Box>
    </DeleteAppointmentStyles.DialogWrapper>
  );
};
