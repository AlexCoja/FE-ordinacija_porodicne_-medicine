import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

/* Types */
import { AddTransactionTypes } from '../AddNewTransaction.type';

export const useAddNewTransaction = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();

  const jwtToken = localStorage.getItem('accessToken');

  const addNewTransaction = useCallback(
    async (
      user: number,
      currency: number,
      amount: number,
      usdAmount: number,
      dxtaAmount: number,
      apr: number,
      address: string,
      txHash: string
    ) => {
      setLoading(true);

      const data: AddTransactionTypes = {
        userId: user,
        currencyId: currency,
        amount: amount,
        usdAmount: usdAmount,
        dxtaAmount: dxtaAmount,
        apr: apr,
        address: address,
        txHash: txHash
      };

      try {
        const result = await APIService.addNewTransaction(jwtToken, data);
        if (result) {
          setData(result);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
      }
    },
    [setError, setLoading, setData]
  );

  return [addNewTransaction, { data, loading, error }] as const;
};
