import type { Dispatch, SetStateAction } from "react";

export type FoldingMenuContextValue = {
  /** Активный пункт меню */
  activeMenuItemId: string | null;
  setActiveMenuItemId: Dispatch<SetStateAction<string | null>>;
  openMenuItemIds: Set<string>;
  openMenuItems: (ids: Set<string>) => void;
  closeMenuItems: (ids: Set<string>) => void;
  toggleMenuItems: (ids: Set<string>) => void;
};
