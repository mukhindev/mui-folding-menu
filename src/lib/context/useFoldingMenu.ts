import { useContext } from "react";
import { FoldingMenuContext } from "./FoldingMenuContext";

export const useFoldingMenu = () => {
  const contextValue = useContext(FoldingMenuContext);

  if (!contextValue) {
    throw new Error("useFoldingMenu must be used within a FoldingMenuProvider");
  }

  return contextValue;
};
