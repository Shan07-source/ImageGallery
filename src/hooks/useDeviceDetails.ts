import { useEffect } from 'react';
import { DeviceDetailsModule } from '@modules/DeviceDetails';
import { useAppDispatch, useAppSelector } from '@store/hooks';
import {
  setDeviceDetails,
  setDeviceLoading,
  setDeviceError,
  selectDeviceDetails,
  selectDeviceLoading,
} from '@store/slices/deviceSlice';

interface UseDeviceDetailsReturn {
  details: ReturnType<typeof selectDeviceDetails>;
  isLoading: boolean;
  refresh: () => Promise<void>;
}

export function useDeviceDetails(): UseDeviceDetailsReturn {
  const dispatch = useAppDispatch();
  const details = useAppSelector(selectDeviceDetails);
  const isLoading = useAppSelector(selectDeviceLoading);

  const fetchDetails = async () => {
    dispatch(setDeviceLoading(true));
    try {
      const result = await DeviceDetailsModule.getDeviceDetails();
      dispatch(setDeviceDetails(result));
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to load device details';
      dispatch(setDeviceError(message));
    }
  };

  useEffect(() => {
    if (!details) {
      fetchDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { details, isLoading, refresh: fetchDetails };
}
