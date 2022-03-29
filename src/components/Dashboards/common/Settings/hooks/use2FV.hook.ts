import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useDispatch } from '@/store';

/* Services */
import { APIService } from 'src/services/api';
import { update2FV } from '@/slices/twoFactorAuth.slice';

export const use2FV = () => {
  const { data, setData, loading, setLoading, error, setError } = useApi();
  const dispatch = useDispatch();

  const updateTwoFV = useCallback(
    async (isEnabled: boolean) => {
      const jwtToken = localStorage.getItem('accessToken');

      setLoading(true);

      try {
        if (isEnabled) {
          dispatch(update2FV(true));
          sessionStorage.setItem('current2FV', 'true');
        } else {
          dispatch(update2FV(false));
          sessionStorage.setItem('current2FV', 'false');
        }

        const result = isEnabled
          ? await APIService.enable2FV(jwtToken)
          : await APIService.disable2FV(jwtToken);

        if (result) {
          setData(result);
        } else {
          setData(undefined);
        }

        setLoading(false);
      } catch (e: any) {
        setError(e.message);
        setLoading(false);
        setData('2FV update failed!');
      }
    },
    [setError, setLoading, setData]
  );

  return [updateTwoFV, { data, loading, error }] as const;
};
