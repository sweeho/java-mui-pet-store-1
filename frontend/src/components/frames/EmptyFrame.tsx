import type { ReactNode } from "react";

import { CartIcon } from "../icons";
import { StateFrame } from "./StateFrame";

export interface EmptyFrameProps {
  title: string;
  message: string;
  /** Buttons or links, such as "Browse the catalog". */
  action?: ReactNode;
}

/** What a page shows when there is nothing to list yet. */
export function EmptyFrame({ title, message, action }: EmptyFrameProps) {
  return (
    <StateFrame
      testId="empty-frame"
      icon={<CartIcon />}
      tone="primary"
      title={title}
      message={message}
    >
      {action}
    </StateFrame>
  );
}
