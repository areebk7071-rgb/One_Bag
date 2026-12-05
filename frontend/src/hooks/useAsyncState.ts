import { useCallback, useState } from 'react';
import type { ApiError, ApiResponse, AsyncState } from '../types';

export function useAsyncState<T>(initialData: T | null = null) {
  const [state, setState] = useState<AsyncState<T>>({
    status: 'idle',
    data: initialData,
    error: null,
  });

  const run = useCallback(async (task: () => Promise<ApiResponse<T>>): Promise<ApiResponse<T>> => {
    setState((prev) => ({
      status: 'loading',
      data: prev.data,
      error: null,
    }));

    try {
      const response = await task();
      if (response.ok) {
        setState({ status: 'success', data: response.data, error: null });
      } else {
        setState({ status: 'error', data: null, error: response.error });
      }
      return response;
    } catch (err) {
      const error: ApiError = {
        message: err instanceof Error ? err.message : 'Unexpected error occurred.',
      };
      setState({ status: 'error', data: null, error });
      return { ok: false, data: null, error };
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: 'idle', data: initialData, error: null });
  }, [initialData]);

  return {
    ...state,
    isIdle: state.status === 'idle',
    isLoading: state.status === 'loading',
    isError: state.status === 'error',
    isSuccess: state.status === 'success',
    run,
    reset,
  };
}
