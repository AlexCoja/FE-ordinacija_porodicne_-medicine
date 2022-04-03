import styled from 'styled-components';
import arrowDown from '@/public/static/images/arrow-down-icon.svg';
import { AllTransactionsSwitchTypes } from './AllTransactionsSwitch.types';
const Wrapper = styled.div`
  border: 1px solid silver;
  padding: 8px 16px;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  position: relative;
  cursor: pointer;
  width: max-content;
  border-radius: 4px;
  & > *:not(:last-child) {
    margin-right: 8px;
  }
  &:hover {
    background: #f4f4f4;
  }
`;

const Dot = styled.div`
  width: 5px;
  height: 5px;
  background: ${(props) => (props.currentStatus ? 'green' : 'red')};
  border-radius: 100%;
`;

const Arrow = styled.div`
  width: 24px;
  height: 24px;
  background: url(${arrowDown});
`;

const Dropdown = styled.div<AllTransactionsSwitchTypes>`
  width: calc(100% + 2px);

  background: grey;
  position: absolute;
  top: calc(100% + 8px);
  left: -1px;
  z-index: 9999;
  border: 1px solid silver;
  background: white;
  padding: 8px;
  border-radius: 4px;

  display: ${(props) => (props.isDropdownOpen ? 'block' : 'none')};
  & > *:not(:last-child) {
    margin-bottom: 8px;
  }
`;

const DropdownItem = styled.div`
  font-size: 14px;
  padding: 8px 14px;
  border-radius: 4px;
  color: grey;
  text-align: start;
  cursor: pointer;
  &:hover {
    background: #f4f4f4;
  }
`;

export const AllTransactionsSwitchStyles = {
  Wrapper,
  Dot,
  Arrow,
  Dropdown,
  DropdownItem
};
