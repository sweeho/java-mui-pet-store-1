import type { ReactNode } from "react";

export interface ErrorFrameProps {
  title: string;
  message: string;
  onRetry: () => void;
  action?: ReactNode;
}

export function ErrorFrame(_props: ErrorFrameProps): ReactNode {
  throw new Error("VortexNotImplemented");
}
