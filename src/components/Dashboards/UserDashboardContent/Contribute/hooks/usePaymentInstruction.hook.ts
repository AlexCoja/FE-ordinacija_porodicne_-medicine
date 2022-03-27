import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { PaymentInstructionTypes } from '@/services/api/api.types';

export const usePaymentInstruction = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<PaymentInstructionTypes>();

  const jwtToken = localStorage.getItem('accessToken');

  const getPaymentInstruction = useCallback(
    async (currencyName: string) => {
      setLoading(true);

      try {
        const result = await APIService.getPaymentInstruction(
          jwtToken,
          currencyName
        );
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

  return [getPaymentInstruction, { data, loading, error }] as const;
};
