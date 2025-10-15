import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import FolderOpenOutlinedIcon from "@mui/icons-material/FolderOpenOutlined";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import type { ButtonProps } from "@mui/material";
import { alpha } from "@mui/material";
import { Box } from "@mui/material";
import { Button, Collapse, Divider, styled } from "@mui/material";
import { Ref, useEffect } from "react";
import { useRef } from "react";
import { useCallback, useImperativeHandle } from "react";
import { Fragment, forwardRef, isValidElement, useState } from "react";
import { useFoldingMenu } from "./context/useFoldingMenu";
import type { FoldingMenuExtendButton } from "./types/FoldingMenuExtendButton";
import type { FoldingMenuItem } from "./types/FoldingMenuItem";
import type { FoldingMenuRef } from "./types/FoldingMenuRef";
import { getPathToMenuItem } from "./utils/getPathToMenuItem";

interface FoldingMenuProps {
  /**
   * Меню состоит из элементов. Элементы могут быть вложенные в одномерный или двумерный массив.
   * В случаи двумерного массива, между группами образуются разделители.
   * */
  menu: FoldingMenuItem[] | FoldingMenuItem[][];
  color?: ButtonProps["color"];
  /**
   * Расширение кнопки меню возможностями другого элемента.
   *
   * Например, мы можем расширить кнопку ссылкой React Router,
   * использую как id нужный на путь в роутере.
   *
   * ```TypeScript
   * import { Link } from "react-router-dom";
   *
   * <FoldingMenu
   *   ref={ref}
   *   menu={menu}
   *   extendButton={(item) => <Link to={item.id} />}
   * />
   * ```
   * */
  extendButton?: FoldingMenuExtendButton;
}

/** Складное меню */
export default forwardRef(function FoldingMenu(
  props: FoldingMenuProps,
  ref: Ref<FoldingMenuRef>,
) {
  const { menu, color = "inherit", extendButton } = props;

  const extendButtonRef = useRef(extendButton);
  extendButtonRef.current = extendButton;

  const { openMenuItems, setActiveMenuItemId } = useFoldingMenu();

  const openPathToMenuItem = useCallback(
    (id: string) => {
      const pathIds = getPathToMenuItem(menu, id);
      openMenuItems(pathIds);
    },
    [menu, openMenuItems],
  );

  useImperativeHandle(ref, () => {
    return {
      openPathToMenuItem,
      setActiveMenuItemId,
    };
  }, [openPathToMenuItem, setActiveMenuItemId]);

  return (
    <FoldingMenuContainer data-component="FoldingMenu">
      {menu.map((item, index) => {
        return (
          <FoldingMenuBranch
            key={index}
            item={item}
            first={index === 0}
            color={color}
            extendButton={extendButtonRef.current}
          />
        );
      })}
    </FoldingMenuContainer>
  );
});

interface FoldingMenuBranchProps {
  item: FoldingMenuItem | FoldingMenuItem[];
  /** Является первым элементом в своей ветке */
  first: boolean;
  color: ButtonProps["color"];
  extendButton?: FoldingMenuExtendButton;
}

function FoldingMenuBranch(props: FoldingMenuBranchProps) {
  const { item, first, color, extendButton } = props;

  const { activeMenuItemId, openMenuItemIds, toggleMenuItems } =
    useFoldingMenu();

  if (item === null) {
    return null;
  }

  if (item === undefined) {
    return null;
  }

  if (item === false) {
    return null;
  }

  if (Array.isArray(item)) {
    const isEmpty =
      item.filter((el) => (el ? (el.show ?? true) : false)).length === 0;

    return (
      <Fragment>
        {!first && !isEmpty && (
          <FoldingMenuDivider
            data-component="FoldingMenu/Divider"
            orientation="horizontal"
            flexItem
          />
        )}
        {item.map((item, index) => {
          return (
            <FoldingMenuBranch
              key={index}
              item={item}
              first={index === 0}
              color={color}
              extendButton={extendButton}
            />
          );
        })}
      </Fragment>
    );
  }

  if (!(item.show ?? true)) {
    return null;
  }

  if ("children" in item) {
    const extensionElement = extendButton?.(item) || null;

    const isOpen = openMenuItemIds.has(item.id);

    const icon =
      typeof item.icon === "function" ? item.icon(isOpen) : item.icon;

    const defaultIcon = isOpen ? (
      <FolderOpenOutlinedIcon />
    ) : (
      <FolderOutlinedIcon />
    );

    return (
      <>
        <FoldingMenuItem data-component="FoldingMenu/Button">
          <FoldingMenuButton
            data-component="FoldingMenu/Button"
            type="button"
            aria-expanded={isOpen}
            aria-controls={`submenu-${item.id}`}
            color={item.color ?? color}
            startIcon={icon ?? defaultIcon}
            onClick={() => toggleMenuItems(new Set([item.id]))}
            // Расширяем кнопку возможностями
            component={extensionElement?.type}
            {...extensionElement?.props}
          >
            <FoldingMenuText data-label>{item.label}</FoldingMenuText>
          </FoldingMenuButton>
        </FoldingMenuItem>
        <Collapse
          data-component="FoldingMenu/Children"
          in={openMenuItemIds.has(item.id)}
        >
          <FoldingMenuContainer indent id={`submenu-${item.id}`}>
            {item.children.map((item, index) => {
              return (
                <FoldingMenuBranch
                  key={index}
                  item={item}
                  first={index === 0}
                  color={color}
                  extendButton={extendButton}
                />
              );
            })}
          </FoldingMenuContainer>
        </Collapse>
      </>
    );
  }

  if ("loader" in item) {
    return (
      <AsyncFoldingMenuItem
        label={item.label}
        loader={item.loader()}
        color={color}
        extendButton={extendButton}
      />
    );
  }

  if ("render" in item) {
    const isOpen = openMenuItemIds.has(item.id);
    const isActive = activeMenuItemId === item.id;

    return item.render({ item, isOpen, isActive });
  }

  if (item) {
    const extensionElement = extendButton?.(item) || null;

    return (
      <FoldingMenuItem data-component="FoldingMenu/Button">
        <FoldingMenuButton
          data-activated={activeMenuItemId === item.id}
          color={item.color ?? color}
          startIcon={item.icon ?? <ArticleOutlinedIcon />}
          onClick={item.onClick}
          // Расширяем кнопку возможностями
          component={extensionElement?.type}
          {...extensionElement?.props}
        >
          <FoldingMenuText data-label>{item.label}</FoldingMenuText>
        </FoldingMenuButton>
      </FoldingMenuItem>
    );
  }

  if (isValidElement(item)) {
    return item;
  }

  return null;
}

interface AsyncNodeProps {
  label: string;
  loader: Promise<FoldingMenuItem | FoldingMenuItem[]>;
  color: ButtonProps["color"];
  extendButton?: FoldingMenuExtendButton;
}

function AsyncFoldingMenuItem(props: AsyncNodeProps) {
  const { label, loader, color, extendButton } = props;

  const [item, setItem] = useState<FoldingMenuItem | FoldingMenuItem[] | null>(
    null,
  );

  useEffect(() => {
    let mounted = true;

    loader.then((result) => {
      if (mounted) {
        setItem(result);
      }
    });

    return () => {
      mounted = false;
    };
  }, [loader]);

  if (item) {
    return (
      <FoldingMenuBranch
        item={item}
        first={true}
        color={color}
        extendButton={extendButton}
      />
    );
  }

  return (
    <FoldingMenuItem data-component="FoldingMenu/Loader">
      <FoldingMenuLoaderFallback
        startIcon={
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 20,
              height: 20,
            }}
          >
            <PointProgress />
          </Box>
        }
        color={color}
      >
        <FoldingMenuText data-label>{label}</FoldingMenuText>
      </FoldingMenuLoaderFallback>
    </FoldingMenuItem>
  );
}
/** Компонент, который выглядит как кнопка, но ей не является */
function LikeButton(props: ButtonProps) {
  return <Button component="div" role="none" {...props} />;
}

const FoldingMenuContainer = styled("ul")<{ indent?: true }>(({ indent }) => ({
  display: "flex",
  flexDirection: "column",
  margin: 0,
  marginLeft: indent && 24,
  padding: 0,
  listStyle: "none",
}));

const FoldingMenuItem = styled("li")(() => ({
  display: "flex",
  flexDirection: "column",
  width: "100%",
  marginTop: 4,
  marginBottom: 4,
}));

const FoldingMenuButton = styled(Button)(({ theme, color }) => ({
  "&[data-activated=true]": {
    backgroundColor: alpha(
      theme.palette[!color || color === "inherit" ? "primary" : color].main,
      theme.palette.action.activatedOpacity,
    ),
  },
}));

const FoldingMenuLoaderFallback = styled(LikeButton)(() => ({}));

const FoldingMenuText = styled("span")(() => ({
  flexGrow: 1,
  textAlign: "left",
  textOverflow: "ellipsis",
  overflow: "hidden",
  whiteSpace: "nowrap",
  minWidth: 0,
  lineHeight: 1.2,
}));

const FoldingMenuDivider = styled(Divider)(() => ({
  marginTop: 8,
  marginBottom: 8,
}));

/** Прогресс в виде пульсирующей точки */
const PointProgress = styled("div")(({ theme }) => ({
  width: 8,
  height: 8,
  borderRadius: 8,
  backgroundColor: theme.palette.primary.main,
  animation: "pulse 0.5s infinite alternate",
  "@keyframes pulse": {
    from: { transform: "scale(0.5)" },
    to: { transform: "scale(1)" },
  },
}));
