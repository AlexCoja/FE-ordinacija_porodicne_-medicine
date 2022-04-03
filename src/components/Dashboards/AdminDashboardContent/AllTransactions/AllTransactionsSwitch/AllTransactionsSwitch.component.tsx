import { Slide } from '@mui/material';
import React, { useEffect, useState } from 'react';

/* Hooks */
import { useTransactionActions } from './hooks';
import { useSnackbar } from 'notistack';

/* Types */
import { AllTransactionsSwitchTypes } from './AllTransactionsSwitch.types';

/* Styles */
import { AllTransactionsSwitchStyles } from './AllTransactionsSwitch.styles';

export const AllTransactionsSwitch = ({
  currentState,
  transactionId
}: AllTransactionsSwitchTypes) => {
  const [updateTransactionState, { data: updateTransactionStateData }] =
    useTransactionActions();
  const { enqueueSnackbar } = useSnackbar();

  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(true);

  const StatusDropdownHandler = () => {
    if (!showStatusDropdown) {
      setShowStatusDropdown(true);
    } else {
      setShowStatusDropdown(false);
    }
  };

  const StatusHandler = () => {
    if (!currentStatus) {
      setCurrentStatus(true);
      updateTransactionState('Success', transactionId);
    } else {
      setCurrentStatus(false);
      updateTransactionState('Cancel', transactionId);
    }
  };

  useEffect(() => {
    if (currentState === 'Success') {
      setCurrentStatus(true);
    } else {
      setCurrentStatus(false);
    }
  }, [currentState]);

  useEffect(() => {
    if (updateTransactionStateData) {
      enqueueSnackbar('Transaction status is successfully updated', {
        variant: 'success',
        anchorOrigin: {
          vertical: 'bottom',
          horizontal: 'right'
        },
        autoHideDuration: 3000,
        TransitionComponent: Slide
      });
    }
  }, [updateTransactionStateData]);

  return (
    <>
      <AllTransactionsSwitchStyles.Wrapper onClick={StatusDropdownHandler}>
        <AllTransactionsSwitchStyles.Dot currentStatus={currentStatus} />
        <p>{currentStatus ? 'Approved' : 'Canceled'}</p>
        <AllTransactionsSwitchStyles.Arrow />
        <AllTransactionsSwitchStyles.Dropdown
          isDropdownOpen={showStatusDropdown}
        >
          <AllTransactionsSwitchStyles.DropdownItem onClick={StatusHandler}>
            <p>{currentStatus ? 'Cancel' : 'Approve'}</p>
          </AllTransactionsSwitchStyles.DropdownItem>
        </AllTransactionsSwitchStyles.Dropdown>
      </AllTransactionsSwitchStyles.Wrapper>
    </>
  );
};
