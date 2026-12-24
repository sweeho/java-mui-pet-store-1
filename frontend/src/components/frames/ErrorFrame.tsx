import Button from "@mui/material/Button";
import type { ReactNode } from "react";

import { ErrorIcon, RefreshIcon } from "../icons";
import { StateFrame } from "./StateFrame";

export interface ErrorFrameProps {
  title: string;
  message: string;
  /** Runs the page's own failed query again. */
  onRetry: () => void;
  action?: ReactNode;
}

/** What a page shows when its data could not be loaded, with a way to try again. */
export function ErrorFrame({ title, message, onRetry, action }: ErrorFrameProps) {
  return (
    <StateFrame
      testId="error-frame"
      role="alert"
      icon={<ErrorIcon />}
      tone="error"
      title={title}
      message={message}
    >
      <Button variant="contained" startIcon={<RefreshIcon />} onClick={onRetry}>
        Try again
      </Button>
      {action}
    </StateFrame>
  );
}
