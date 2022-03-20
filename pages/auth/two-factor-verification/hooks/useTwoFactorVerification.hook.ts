import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useAuth } from '@/hooks/useAuth';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { QRCodeResponse } from '@/services/api/api.types';

export const useTwoFactorValidation = () => {
  const { login } = useAuth() as any;

  const { data, setData, loading, setLoading, error, setError } =
    useApi<QRCodeResponse>();

  const jwtToken = sessionStorage.getItem('accessToken');

  const getQRCode = useCallback(async () => {
    setLoading(true);

    try {
      const result = await APIService.getQrCode(jwtToken);
      console.log(
        '🚀 ~ file: useTwoFactorVerification.hook.ts ~ line 21 ~ getQRCode ~ result',
        result
      );
      if (result) {
        // return data object as state for usage in parent component
        setData(result.base64Image);
      } else {
        setData(undefined);
      }

      setLoading(false);
    } catch (e: any) {
      if (e.message !== 'QR code base64 process failed') {
        setError(e);
        setLoading(false);
      }
    }
  }, [setError, setLoading, setData]);

  const verifyQRcode = useCallback(
    async (code: string) => {
      setLoading(true);

      try {
        const result = await APIService.verifyQRCode(jwtToken, code);
        console.log(
          '🚀 ~ file: useTwoFactorVerification.hook.ts ~ line 52 ~ result',
          result
        );

        if (result) {
          // Authorize user in system //
          localStorage.setItem('accessToken', jwtToken);
          login();

          // Remove from session storage unnecessary token
          sessionStorage.removeItem('accessToken');

          // return data object as state for usage in parent component
          setData(result.validationResponse);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        if (e.message !== 'QR code valdation failed') {
          setError(e);
          setLoading(false);
        }
      }
    },
    [setError, setLoading, setData]
  );

  return [getQRCode, verifyQRcode, { data, loading, error }] as const;
};
