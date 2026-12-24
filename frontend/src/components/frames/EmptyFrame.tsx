import type { ReactNode } from "react";

export interface EmptyFrameProps {
  title: string;
  message: string;
  action?: ReactNode;
}

export function EmptyFrame(_props: EmptyFrameProps): ReactNode {
  throw new Error("VortexNotImplemented");
}
