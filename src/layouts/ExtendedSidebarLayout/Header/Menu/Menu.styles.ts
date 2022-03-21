import styled from 'styled-components';

const ContributeCodeWrapper = styled.div`
  width: 100%;
  padding: 24px;
  display: flex;
  flex-direction: column;
`;

const ContributeCodeField = styled.div`
  width: 100%;
  height: auto;
  padding: 24px;
  border-radius: 4px;
  border: 1px solid #dadada;
  margin-bottom: 16px;
  overflow-wrap: anywhere;
  max-width: 600px;
`;

const ContributeCopyBtn = styled.div`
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

const BackBtn = styled.div`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  margin-bottom: 16px;
  border: 1px solid #dadada;
  cursor: pointer;
`;

export const MenuStyles = {
  ContributeCodeWrapper,
  BackBtn,
  ContributeCodeField,
  ContributeCopyBtn
};
