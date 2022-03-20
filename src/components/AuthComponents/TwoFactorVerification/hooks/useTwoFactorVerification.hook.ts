import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { QRCodeResponse } from '@/services/api/api.types';

export const useTwoFactorValidation = () => {
  const { data, setData, loading, setLoading, error, setError } =
    useApi<QRCodeResponse>();

  const jwtToken = sessionStorage.getItem('accessToken');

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
      setError('QR code base64 process failed');
      setLoading(false);
    }
  }, [setError, setLoading, setData]);

  return [getQRCode, { data, loading, error }] as const;
};
