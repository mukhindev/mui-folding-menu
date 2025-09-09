import type { ReactElement } from "react";
import type { FoldingMenuButton, FoldingMenuChildren } from "./FoldingMenuItem";

/** Расширяет поведение кнопки другим React элементом (добавляет его свойства к себе) */
export type FoldingMenuExtendButton = (
  item: FoldingMenuButton | FoldingMenuChildren,
) => ReactElement | null | false;
