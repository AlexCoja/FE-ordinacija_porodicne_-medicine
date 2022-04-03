import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { QRCodeResponse } from '@/services/api/api.types';

export const useQRCode = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<QRCodeResponse>();

  const jwtToken = localStorage.getItem('accessToken');

  const getQRCode = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.getQrCode(jwtToken);
      if (result) {
        // return data object as state for usage in parent component
        setData(result);
      } else {
        setData(undefined);
      }

      setLoading(false);
    } catch (e: any) {
      setError(e.message);
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [getQRCode, { data, loading, error }] as const;
};
