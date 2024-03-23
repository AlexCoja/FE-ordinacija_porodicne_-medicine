import {
  Box,
  Card,
  TextField,
  Dialog,
  Avatar,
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
        align-items: center;
        justify-content: center;
    `
);

const DialogWrapper = styled(Dialog)(
  () => `
          .MuiDialog-paper {
            overflow: visible;
          }
    `
);

const AvatarSuccess = styled(Avatar)(
  ({ theme }) => `
          background-color: ${theme.colors.success.main};
          color: ${theme.palette.success.contrastText};
          width: ${theme.spacing(12)};
          height: ${theme.spacing(12)};
          box-shadow: ${theme.colors.shadows.success};
          top: -${theme.spacing(6)};
          position: absolute;
          left: 50%;
          margin-left: -${theme.spacing(6)};
    
          .MuiSvgIcon-root {
            font-size: ${theme.typography.pxToRem(45)};
          }
    `
);

const FormWrapper = styled(Card)`
  background-color: #fff;
  background: var(--gradientRedToPurple);
  border-radius: 0;
  position: relative;
  z-index: 1;
  color: #000;
  padding: 20px 60px;
  cursor: pointer;
  margin-bottom: 30px;

  &::after {
    content: '';
    position: absolute;
    inset: 2px;
    background-color: #fff;
    z-index: -1;
  }
`;

const OldPasswordInput = styled(TextField)(
  () => `
        .MuiInputBase-input {
          border: 1px solid #f1f1f1;
          color: #000;
          background-color: #fff !important;
         },

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root.Mui-error {
        color: #000
      }

      .css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-ch4atr-MuiInputBase-input-MuiOutlinedInput-input:focus {
        border: 0
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        display: none
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root.Mui-focused {
        display: block
      }
  `
);

const PasswordInput = styled(TextField)(
  () => `
        .MuiInputBase-input {
          border: 1px solid #f1f1f1;
          color: #000;
          background-color: #fff !important;
         },

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root.Mui-error {
        color: #000
      }

      .css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-ch4atr-MuiInputBase-input-MuiOutlinedInput-input:focus {
        border: 0
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        display: none
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root.Mui-focused {
        display: block
      }
  `
);

const PasswordConfirm = styled(TextField)(
  () => `
        .MuiInputBase-input {
          border: 1px solid #f1f1f1;
          color: #000;
          background-color: #fff !important;
         },

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-e950tm-MuiFormLabel-root-MuiInputLabel-root.Mui-error {
        color: #000
      }

      .css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        color: #000
      }

      .css-ch4atr-MuiInputBase-input-MuiOutlinedInput-input:focus {
        border: 0
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root {
        display: none
      }

      .MuiInputLabel-root.MuiInputLabel-formControl.MuiInputLabel-animated.MuiInputLabel-shrink.MuiInputLabel-outlined.MuiFormLabel-root.MuiFormLabel-colorPrimary.MuiFormLabel-filled.css-1312sz6-MuiFormLabel-root-MuiInputLabel-root.Mui-focused {
        display: block
      }
  `
);

const ChangePasswordStyles = {
  MainContent,
  DialogWrapper,
  AvatarSuccess,
  FormWrapper,
  PasswordInput,
  PasswordConfirm,

  OldPasswordInput
};

export default ChangePasswordStyles;

export const ButtonStyleOverride = {
  mt: 3,
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const DialogButtonStyleOverride = {
  background: LinearGradient,
  borderRadius: 0,
  height: 56
};

export const FormWrapperStyleOverride = {
  mt: 15,
  p: 4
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
  pt: 10
};

export const DialogMainTitleStyleOverride = {
  py: 3,
  px: 10
};
