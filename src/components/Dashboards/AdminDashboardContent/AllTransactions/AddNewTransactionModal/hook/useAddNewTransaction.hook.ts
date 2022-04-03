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
    async (user: number, amount: number, currency: number) => {
      setLoading(true);

      const data: AddTransactionTypes = {
        user: user,
        amount: amount,
        currency: currency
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
