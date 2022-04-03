import styled from 'styled-components';

const Overlay = styled.div`
  width: 100%;
  height: 100vh;
  position: fixed;
  background-color: rgba(0, 0, 0, 0.4);
  left: 0;
  top: 0;
  z-index: 9999999;
  display: grid;
  place-items: center;
  padding: 0;
  @media (min-width: 550px) {
    padding: 24px;
  }
`;

const Modal = styled.div`
  height: 100%;
  max-width: 600px;
  width: 100%;
  background-color: white;
  border-radius: 0;

  position: relative;
  display: grid;
  grid-template: auto 1fr auto / 1fr;
  @media (min-width: 550px) {
    border-radius: 12px;
    min-height: 368px;
    max-height: calc(100% - 48px);
    height: auto;
  }
`;

const ModalContent = styled.div`
  overflow-y: scroll;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const ModalHeader = styled.div`
  width: 100%;
  padding: 24px;
  border-bottom: 1px solid silver;
`;

const ModalFooter = styled.div`
  width: 100%;
  padding: 24px;
  border-top: 1px solid silver;
  display: flex;
  justify-content: center;
  gap: 16px;
`;

const Input = styled.input`
  width: 100%;
  border: 1px solid grey;
  background: white;
  border-radius: 4px;
  padding: 16px;
`;

const Button = styled.button`
  color: white;
  background-color: black;
  padding: 16px 24px;
  border: 0;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 700;
  font-size: 15px;
  &:hover {
    filter: brightness(0.9);
  }
`;
export const Styles = {
  Overlay,
  Modal,
  Input,
  ModalContent,
  ModalHeader,
  ModalFooter,
  Button
};
