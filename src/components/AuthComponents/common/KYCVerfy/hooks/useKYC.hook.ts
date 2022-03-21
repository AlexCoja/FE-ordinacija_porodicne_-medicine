import { useCallback } from 'react';

// Hooks //
import { useApi } from '@/hooks/useApi';
import { useDispatch } from '@/store';
import { updateKYC } from '@/slices/kycVerified.slice';

/* Services */
import { APIService } from 'src/services/api';

// Types //
import { KYCSumSubTypes } from '@/services/api/api.types';

export const useKYC = () => {
  const {} = useApi<KYCSumSubTypes>();
  const dispatch = useDispatch();

  const updateKYCStatus = useCallback(async () => {
    try {
      const result: KYCSumSubTypes = await APIService.checkKYCStatus();
      if (result) {
        dispatch(updateKYC(result.message));
      }
    } catch (e: any) {
      console.log(e.message);
    }
  }, []);

  return [updateKYCStatus] as const;
};
