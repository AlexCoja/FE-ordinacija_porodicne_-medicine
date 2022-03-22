import { MenuList, styled } from '@mui/material';

const MenuListWrapperSecondary = styled(MenuList)(
  ({ theme }) => `
  padding: ${theme.spacing(3)};
  display: grid;
  grid-template: auto / 1fr;
  @media (min-width: 500px){
    grid-template: auto / 1fr 1fr;
  }

  & .MuiMenuItem-root {
      border-radius: 50px;
      padding: ${theme.spacing(1, 1, 1, 2.5)};
      min-width: 200px;
      margin-bottom: 2px;
      position: relative;
      color: ${theme.colors.alpha.black[70]};

      &.Mui-selected,
      &:hover,
      &.MuiButtonBase-root:active {
          background: ${theme.colors.alpha.black[10]};
          color: ${theme.colors.alpha.black[100]};
      }

      &:last-child {
          margin-bottom: 0;
      }
    }
`
);

const ContributeCodeWrapper = styled('div')`
  width: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
  p {
    margin-bottom: 16px;
  }
`;

const ContributeCodeField = styled('div')`
  width: 100%;
  height: auto;
  padding: 24px;
  border-radius: 4px;
  border: 1px solid #dadada;
  margin-bottom: 16px;
  overflow-wrap: anywhere;
  max-width: 600px;
`;

const ContributeCopyBtn = styled('div')`
  padding: 12px 16px;
  background: grey;
  font-size: 15px;
  background-color: #f2f5f9;
  display: flex;
  align-self: center;
  border-radius: 4px;
  border: 1px solid #d1def0;
  cursor: pointer;
  img {
    margin-left: 16px;
  }
`;

const ContributeBackBtn = styled('div')`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  margin-bottom: 16px;
  border: 1px solid #dadada;
  cursor: pointer;
`;

const ContributeNameBtn = styled('input')`
  border: 0;
  padding: 12px 20px;
  border-radius: 50px;
  outline: 0;
  font-size: 15px;
  font-weight: 700;
  color: var(--primary5);
  cursor: pointer;
  display: block;
  width: 100%;
  &:hover {
    background: rgba(0, 0, 0, 0.1);
  }
`;

const ContributeClosePopup = styled('div')`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  position: absolute;
  right: 0;
  top: 0;
  cursor: pointer;
`;

export const ContributeStyles = {
  ContributeCodeWrapper,
  ContributeBackBtn,
  ContributeCodeField,
  ContributeCopyBtn,
  ContributeNameBtn,
  ContributeClosePopup,
  MenuListWrapperSecondary
};
