import { createContext } from "react";
import type { FoldingMenuContextValue } from "./FoldingMenuContextValue";

export const FoldingMenuContext = createContext<FoldingMenuContextValue | null>(
  null,
);
