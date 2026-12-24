import type { UseQueryResult } from "@tanstack/react-query";
import type { ReactNode } from "react";

import { ErrorFrame } from "./ErrorFrame";
import { LoadingFrame } from "./LoadingFrame";

export interface QueryFrameProps<T> {
  query: UseQueryResult<T>;
  /** The status line while loading, such as "Loading the catalog…". */
  loadingLabel?: string;
  errorTitle: string;
  isEmpty: (data: T) => boolean;
  /** The frame shown when `isEmpty` says the result has nothing in it. */
  empty: ReactNode;
  render: (data: T) => ReactNode;
  errorAction?: ReactNode;
}

/** Renders a query as the shared loading, error (retry refetches it), empty or content state. */
export function QueryFrame<T>({
  query,
  loadingLabel,
  errorTitle,
  isEmpty,
  empty,
  render,
  errorAction,
}: QueryFrameProps<T>) {
  if (query.isPending) return <LoadingFrame label={loadingLabel} />;
  if (query.isError) {
    return (
      <ErrorFrame
        title={errorTitle}
        message="Something went wrong on our side. Try again in a moment."
        onRetry={() => void query.refetch()}
        action={errorAction}
      />
    );
  }
  return isEmpty(query.data) ? empty : render(query.data);
}
