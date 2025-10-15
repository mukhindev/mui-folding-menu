import type { ButtonProps } from "@mui/material";
import type { ReactNode } from "react";

type BaseFoldingMenuItem = {
  id: string;
  /** Управление скрытием/показом (по-умолчанию true) */
  show?: boolean;
};

export type FoldingMenuButton = BaseFoldingMenuItem & {
  label: string;
  icon?: ReactNode;
  color?: ButtonProps["color"];
  /** Действие по клику */
  onClick?: () => void;
};

export type FoldingMenuChildren = BaseFoldingMenuItem & {
  label: string;
  /** Можно отрисовать иконку открытого и закрытого состояний */
  icon?: ReactNode | ((isOpen: boolean) => ReactNode);
  color?: ButtonProps["color"];
  /** Пункт меню с подменю */
  children: FoldingMenuItem[] | FoldingMenuItem[][];
};

export type FoldingMenuRenderer = BaseFoldingMenuItem & {
  /** Отрисовка произвольного элемента */
  render: (params: {
    item: BaseFoldingMenuItem;
    isOpen: boolean;
    isActive: boolean;
  }) => ReactNode;
};

export type FoldingMenuLoader = BaseFoldingMenuItem & {
  label: string;
  /** Динамический погружаемый элемент, будет прелоадер, пока его нет */
  loader: () => Promise<FoldingMenuItem | FoldingMenuItem[]>;
};

export type FoldingMenuItem =
  | FoldingMenuButton
  | FoldingMenuChildren
  | FoldingMenuRenderer
  | FoldingMenuLoader
  | false
  | null
  | undefined;
