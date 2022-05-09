import { Paragraph } from '@/components/UI/Paragraph';
import React, { useState } from 'react';
import ReactDOM from 'react-dom';

/* Hooks */
import { useEditTransactions } from './hooks';

/* Components */
import { InputField } from './InputField';

/* Types */
import {
  EditTransactionDataTypes,
  TransactionDataTypes
} from '../AllTransactionsTable/AllTransactionsTable.types';

/* Constants */
import {
  CANCEL_BUTTON,
  SAVE_BUTTON
} from './AllTransactionsEditModal.constants';

/* Styles */
import { Styles } from './AllTransactionsEditModal.styles';

export const AllTransactionsEditModal = ({
  saveModal,
  closeModal,
  passData,
  isOpen
}: EditTransactionDataTypes) => {
  const [updateCurrentTransaction] = useEditTransactions();

  const [currentAmount, setCurrentAmount] = useState(passData.amount);
  const [currentUsdAmount, setCurrentUsdAmount] = useState(passData.usdAmount);
  const [currentDXTA, setCurrentDXTA] = useState(passData.dxtaAmount);
  const [currentAPR, setCurrentAPR] = useState(passData.apr);
  const [currentDate, setCurrentDate] = useState(passData.dateCreated);

  const currentAmountHandler = (e: any) => {
    setCurrentAmount(e.target.value);
  };

  const currentUsdAmountHandler = (e: any) => {
    setCurrentUsdAmount(e.target.value);
  };

  const currentDXTAHandler = (e: any) => {
    setCurrentDXTA(e.target.value);
  };

  const currentAPRHandler = (e: any) => {
    setCurrentAPR(e.target.value);
  };

  const currentDateHandler = (e: any) => {
    setCurrentDate(e.target.value);
  };

  const CloseModalHandler = () => {
    closeModal;

    /* Reset to default states */
    setCurrentAmount(0);
    setCurrentUsdAmount(0);
    setCurrentDXTA(0);
    setCurrentAPR(0);
  };

  const SaveModalHandler = () => {
    const editTransactionData: TransactionDataTypes = {
      amount: currentAmount !== 0 ? currentAmount : passData.amount,
      usdAmount: currentUsdAmount !== 0 ? currentUsdAmount : passData.usdAmount,
      dxtaAmount: currentDXTA !== 0 ? currentDXTA : passData.dxtaAmount,
      apr: currentAPR !== 0 ? currentAPR : passData.apr,
      dateCreated: currentDate !== '' ? currentDate : passData.dateCreated,
      id: passData.id
    };

    updateCurrentTransaction(editTransactionData);
    saveModal(
      currentAmount,
      currentUsdAmount,
      currentDXTA,
      currentAPR,
      currentDate,
      passData.index
    );

    /* Reset to default states */
    setCurrentAmount(0);
    setCurrentUsdAmount(0);
    setCurrentDXTA(0);
    setCurrentAPR(0);

    closeModal;
  };

  const modal = ReactDOM.createPortal(
    <Styles.Overlay onClick={closeModal}>
      <Styles.Modal>
        <Styles.ModalHeader>
          <Paragraph as="p" size="xxs" color="var(--primary10)">
            Editing:
          </Paragraph>
        </Styles.ModalHeader>
        <Styles.ModalContent>
          <InputField
            label="Amount"
            initialValue={passData.amount}
            handler={currentAmountHandler}
            type="number"
          />
          <InputField
            label="USD Amount"
            initialValue={passData.usdAmount}
            handler={currentUsdAmountHandler}
            type="number"
          />
          <InputField
            label="DXTA Amount"
            initialValue={passData.dxtaAmount}
            handler={currentDXTAHandler}
            type="number"
          />
          <InputField
            label="APR"
            initialValue={passData.apr}
            handler={currentAPRHandler}
            type="number"
          />
          <InputField
            label="Date"
            initialValue={passData.dateCreated.substring(0, 10)}
            handler={currentDateHandler}
            type="date"
          />
        </Styles.ModalContent>
        <Styles.ModalFooter>
          <Styles.Button
            style={{ background: '#e8e8e8', color: '#636363' }}
            onClick={CloseModalHandler}
            className="close-modal-trigger"
          >
            {CANCEL_BUTTON}
          </Styles.Button>
          <Styles.Button
            style={{ background: '#098BF9' }}
            onClick={SaveModalHandler}
            className="close-modal-trigger"
          >
            {SAVE_BUTTON}
          </Styles.Button>
        </Styles.ModalFooter>
      </Styles.Modal>
    </Styles.Overlay>,
    document.getElementById('top-level')
  );

  return <>{isOpen ? modal : ''}</>;
};
