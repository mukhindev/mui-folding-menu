import type { FoldingMenuItem } from "../types/FoldingMenuItem";

/** Получить путь до id, пройдя по всем вложениям children */
export function getPathToMenuItem(
  menu: FoldingMenuItem[] | FoldingMenuItem[][],
  targetId: string,
): Set<string> {
  function dfs(nodes: FoldingMenuItem[], path: string[]): string[] | null {
    for (const node of nodes) {
      if (node === undefined || node === null || node === false) {
        continue;
      }

      const newPath = [...path, node.id];

      if (node.id === targetId) {
        return newPath;
      }

      if ("children" in node && node.children) {
        if (Array.isArray(node.children[0])) {
          for (const group of node.children as FoldingMenuItem[][]) {
            const found = dfs(group, newPath);
            if (found) return found;
          }
        } else {
          const found = dfs(node.children as FoldingMenuItem[], newPath);
          if (found) return found;
        }
      }
    }
    return null;
  }

  for (const group of menu) {
    const found = dfs(Array.isArray(group) ? group : [group], []);

    if (found) {
      return new Set(found);
    }
  }

  return new Set();
}
