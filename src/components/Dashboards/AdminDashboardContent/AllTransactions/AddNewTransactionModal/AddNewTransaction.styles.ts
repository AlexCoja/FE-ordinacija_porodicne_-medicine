import {
  Box,
  TextField,
  Typography,
  Container,
  Dialog,
  Button,
  styled
} from '@mui/material';

const LinearGradient =
  'linear-gradient( 101deg, rgba(49, 239, 167, 1) 0%, rgba(3, 137, 250, 1) 100% );';

const MainContent = styled(Box)(
  () => `
          height: 100%;
          display: flex;
          flex: 1;
          flex-direction: column;
    `
);

const DialogWrapper = styled(Dialog)(
  () => `
          .MuiDialog-paper {
            overflow: visible;
          }
    `
);

const MainWrapper = styled(Container)(
  () => `
          padding-top: 125px
  `
);
const MainTitleWrapper = styled(Box)();
const MainTitle = styled(Typography)();
const Subtitle = styled(Typography)();
const AmountInput = styled(TextField)();
const AddressInput = styled(TextField)();
const TXHashInput = styled(TextField)();
const AddNewTransactionButton = styled(Button)();
const DialogInnerWrapper = styled(Box)();

const AddNewTransactionStyles = {
  MainContent,
  DialogWrapper,
  MainWrapper,
  MainTitleWrapper,
  MainTitle,
  Subtitle,
  AddNewTransactionButton,
  DialogInnerWrapper,
  AmountInput,
  AddressInput,
  TXHashInput
};

export default AddNewTransactionStyles;

export const ButtonStyleOverride = {
  mt: 3,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const MainTitleStyleOverride = {
  mb: 1
};

export const SubtitleStyleOverride = {
  mb: 3
};

export const DialogWrapperStyleOverride = {
  px: 4,
  pb: 4,
  pt: 5,
  overflow: 'scroll',
  scrollBehavior: 'smooth'
};
