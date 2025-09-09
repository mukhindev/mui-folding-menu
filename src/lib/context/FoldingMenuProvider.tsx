import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import { FoldingMenuContext } from "./FoldingMenuContext";
import type { FoldingMenuContextValue } from "./FoldingMenuContextValue";

interface FoldingMenuProviderProps {
  children: ReactNode;
}

export function FoldingMenuProvider(props: FoldingMenuProviderProps) {
  const { children } = props;

  const [openMenuItemIds, setOpenMenuItemIds] = useState<Set<string>>(
    () => new Set(),
  );

  const [activeMenuItemId, setActiveMenuItemId] = useState<string | null>(null);

  const openMenuItems = (ids: Set<string>) => {
    setOpenMenuItemIds((prevState) => new Set([...prevState, ...ids]));
  };

  const closeMenuItems = (ids: Set<string>) => {
    setOpenMenuItemIds(
      (prevState) => new Set([...prevState].filter((x) => !ids.has(x))),
    );
  };

  const toggleMenuItems = (ids: Set<string>) => {
    setOpenMenuItemIds((prevState) => symmetricDifference(prevState, ids));
  };

  const contextValue = useMemo<FoldingMenuContextValue>(() => {
    return {
      activeMenuItemId,
      setActiveMenuItemId,
      openMenuItemIds,
      openMenuItems,
      closeMenuItems,
      toggleMenuItems,
    };
  }, [activeMenuItemId, openMenuItemIds]);

  return (
    <FoldingMenuContext.Provider value={contextValue}>
      {children}
    </FoldingMenuContext.Provider>
  );
}

function symmetricDifference<T>(a: Set<T>, b: Set<T>): Set<T> {
  return new Set([
    ...[...a].filter((x) => !b.has(x)),
    ...[...b].filter((x) => !a.has(x)),
  ]);
}
