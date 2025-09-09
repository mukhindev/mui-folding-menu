import type { Dispatch, SetStateAction } from "react";

export type FoldingMenuRef = {
  /** Установить активный пункт меню */
  setActiveMenuItemId: Dispatch<SetStateAction<string | null>>;
  /** Открыть весь путь до пункта меню (раскрыть все children до него) */
  openPathToMenuItem: (id: string) => void;
};
