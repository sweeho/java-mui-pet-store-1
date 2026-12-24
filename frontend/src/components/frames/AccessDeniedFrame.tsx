import Button from "@mui/material/Button";
import type { ReactNode } from "react";

import { LockIcon } from "../icons";
import { StateFrame } from "./StateFrame";

export interface AccessDeniedFrameProps {
  title: string;
  message: string;
  /** Shown as "Sign in as administrator" when the visitor can sign in. */
  onSignIn?: () => void;
  action?: ReactNode;
}

/** What a page shows to someone the server refused: no retry, since trying again does not help. */
export function AccessDeniedFrame({ title, message, onSignIn, action }: AccessDeniedFrameProps) {
  return (
    <StateFrame
      testId="access-denied-frame"
      icon={<LockIcon />}
      tone="neutral"
      title={title}
      message={message}
    >
      {onSignIn && (
        <Button variant="contained" startIcon={<LockIcon />} onClick={onSignIn}>
          Sign in as administrator
        </Button>
      )}
      {action}
    </StateFrame>
  );
}
