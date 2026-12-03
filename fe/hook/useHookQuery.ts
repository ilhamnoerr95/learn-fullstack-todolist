"use client";

import {
  useQuery,
  type QueryStatus,
  type FetchStatus,
  type QueryObserverResult,
  type RefetchOptions,
} from "@tanstack/react-query";

import { configQueryOptions, type TOptionsParams } from "@/lib/QueryOptions";

export type { TOptionsParams };

export type UseQueryHookResult<TData, TError = Error> = {
  /** Data hasil query, undefined jika data belum tersedia */
  data: TData | undefined;
  /** Objek Error jika query gagal, null jika tidak ada error */
  error: TError | null;
  /** Status query: 'pending' | 'error' | 'success' */
  status: QueryStatus;
  /** Status fetching network: 'fetching' | 'paused' | 'idle' */
  fetchStatus: FetchStatus;
  /** True jika query belum memiliki data dan sedang menunggu request pertama */
  isPending: boolean;
  /** True jika query sedang dalam tahap fetch pertama (isPending && isFetching) */
  isLoading: boolean;
  /** True jika fetch pertama gagal menghasilkan error */
  isLoadingError: boolean;
  /** True jika background refetch gagal */
  isRefetchError: boolean;
  /** True jika query sukses mendapatkan data */
  isSuccess: boolean;
  /** True jika query menghasilkan error */
  isError: boolean;
  /** True setiap kali query sedang mengeksekusi request network */
  isFetching: boolean;
  /** True saat background refetch sedang berjalan (tidak termasuk initial fetch) */
  isRefetching: boolean;
  /** True jika query ingin fetch tetapi dijeda (misal: koneksi offline) */
  isPaused: boolean;
  /** True jika data yang ditampilkan adalah placeholderData */
  isPlaceholderData: boolean;
  /** True jika data di cache sudah kadaluarsa (melewati staleTime) */
  isStale: boolean;
  /** True jika query observer aktif (enabled !== false) */
  isEnabled: boolean;
  /** True jika query sudah pernah di-fetch setidaknya sekali */
  isFetched: boolean;
  /** True jika query di-fetch setelah component dimount */
  isFetchedAfterMount: boolean;
  /** Timestamp (ms) kapan data terakhir berhasil diperbarui */
  dataUpdatedAt: number;
  /** Timestamp (ms) kapan error terakhir terjadi */
  errorUpdatedAt: number;
  /** Jumlah kegagalan fetch yang terjadi berturut-turut */
  failureCount: number;
  /** Alasan kegagalan fetch */
  failureReason: TError | null;
  /** Jumlah pembaruan error */
  errorUpdateCount: number;
  /** Fungsi untuk memicu refetch query secara manual */
  refetch: (options?: RefetchOptions) => Promise<QueryObserverResult<TData, TError>>;
};

export function useHookQuery<TData, TError = Error, TBody = unknown>({
  queryKey,
  auth,
  server,
  method = "GET",
  body,
  headers,
  config,
}: TOptionsParams<TData, TBody>): UseQueryHookResult<TData, TError> {
  // using configQueryOptions to create query options for useQuery
  const queryOpts = configQueryOptions<TData, TBody>({
    queryKey,
    auth,
    server,
    method,
    body,
    headers,
    // allow passing through config options like `enabled` to control query behavior
    config: {
      ...config,
    },
  });

  const query = useQuery(queryOpts);

  return {
    data: query.data,
    error: query.error as TError | null,
    status: query.status,
    fetchStatus: query.fetchStatus,
    isPending: query.isPending,
    isLoading: query.isLoading,
    isLoadingError: query.isLoadingError,
    isRefetchError: query.isRefetchError,
    isSuccess: query.isSuccess,
    isError: query.isError,
    isFetching: query.isFetching,
    isRefetching: query.isRefetching,
    isPaused: query.isPaused,
    isPlaceholderData: query.isPlaceholderData,
    isStale: query.isStale,
    isEnabled: query.isEnabled,
    isFetched: query.isFetched,
    isFetchedAfterMount: query.isFetchedAfterMount,
    dataUpdatedAt: query.dataUpdatedAt,
    errorUpdatedAt: query.errorUpdatedAt,
    failureCount: query.failureCount,
    failureReason: query.failureReason as TError | null,
    errorUpdateCount: query.errorUpdateCount,
    refetch: query.refetch as (
      options?: RefetchOptions
    ) => Promise<QueryObserverResult<TData, TError>>,
  };
}
