import { useMutation } from '@apollo/client';
import { forwardRef, ReactElement, Ref, useEffect, useState } from 'react';

/*  Hooks  */
import { useSnackbar } from 'notistack';

/* Types */
import { BrisiDoktoraTipovi } from './types';
import IZBRISI_DOKTORA from '@/graphql/mutations/izbrisiDoktora';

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

export const BrisiDoktora = ({
  isOpen,
  id,
  setBrisiDoktora
}: BrisiDoktoraTipovi) => {
  const [izbrisiDoktora] = useMutation(IZBRISI_DOKTORA, {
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
    onError: (error, mutationId) => {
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

  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = useState(false);

  const Transition = forwardRef(function Transition(
    props: TransitionProps & { children: ReactElement<any, any> },
    ref: Ref<unknown>
  ) {
    return <Slide direction="down" ref={ref} {...props} />;
  });

  const handleOnClose = () => {
    setOpen(false);
    setBrisiDoktora(PRAZNA_STATE_ZA_BRISANJE);
  };

  const handleIzbrisiTermin = () => {
    izbrisiDoktora({ variables: { izbrisiDoktoraId: id } });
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
