import React, { ReactNode, SetStateAction, useEffect, useRef } from "react";
import styles from './styles.module.css';

type IStyle = {
  [key: string]: string | number;
};

type IUserStylesMap = {
  [key: string]: IStyle;
};

type IStyleElementCSSMap = {
  type: string;
  className: string;
  value: string;
};

type IDialog = {
  isDialogOpen: boolean;
  setIsDialogOpen: (arg: SetStateAction<boolean>) => void;
  escKeyAction?: () => void;
  closeButtonAction?: () => void;
  confirmButtonAction?: () => void;
  cancelButtonAction?: () => void;
  dialogCloseAction?: () => void;
  children?: ReactNode;
  theme?: string,
  dialogClassNames?: string;
  innerClassNames?: string;
  headerClassNames?: string;
  titleClassNames?: string;
  closeButtonClassNames?: string;
  bodyClassNames?: string;
  footerClassNames?: string;
  confirmButtonClassNames?: string;
  cancelButtonClassNames?: string;
  title?: string | ReactNode;
  confirmButtonText?: string | ReactNode;
  cancelButtonText?: string | ReactNode;
  showCloseButton?: boolean;
  closeOnClickOutside?: boolean;
  isConfirmButtonDisabled?: boolean;
  isCancelButtonDisabled?: boolean;
  minWidth?: string;
  width?: string;
  maxWidth?: string;
  minHeight?: string;
  height?: string;
  maxHeight?: string;
  padding?: string;
  fontFamily?: string;
  surfaceColor?: string;
  onSurfaceColor?: string;
  border?: string;
  borderRadius?: string;
  outline?: string;
  boxShadow?: string;
  titleFontSize?: string;
  titleFontWeight?: string;
  titleFontStyle?: string;
  titleLineHeight?: string;
  dialogStyles?: IStyle;
  headerStyles?: IStyle;
  bodyStyles?: IStyle;
  footerStyles?: IStyle;
  footerDirection?: string;
  buttonsAlign?: string;
  buttonsStyles?: IStyle;
  buttonsHoverStyles?: IStyle;
  buttonsActiveStyles?: IStyle;
  confirmButtonStyles?: IStyle;
  confirmButtonHoverStyles?: IStyle;
  confirmButtonActiveStyles?: IStyle;
  confirmButtonAriaLabel?: string;
  confirmButtonOrder?: number;
  cancelButtonStyles?: IStyle;
  cancelButtonHoverStyles?: IStyle;
  cancelButtonActiveStyles?: IStyle;
  cancelButtonAriaLabel?: string;
  cancelButtonOrder?: number;
  closeButtonStyles?: IStyle;
  closeButtonHoverStyles?: IStyle;
  closeButtonActiveStyles?: IStyle;
  closeButtonIcon?: string | ReactNode;
  closeButtonIconStyles?: IStyle;
  closeButtonAriaLabel?: string;
  additionalFooterButtons?: ReactNode;
};

const getFooterButtonsAlign = (align: string | undefined): IStyle => {
  if (!align) return {};
  if (align === 'center') return { '--buttonsAlign': align };
  if (align === 'start' || align === 'end') return { '--buttonsAlign': `flex-${align}` };
  if (align === 'between' || align === 'around' || align === 'evenly') return { '--buttonsAlign': `space-${align}` };
  return {};
};

const getButtonStyles = (styles: IStyle | undefined, order: number | undefined): IStyle => {
  let buttonStyles = {};
  if (styles) buttonStyles = { ...styles };
  if (order) buttonStyles = { ...styles, order };
  return buttonStyles;
};

const convertToVanillaCSS = (styles: IStyle | undefined): string => {
  let values = '';
  if (!styles || Object.keys(styles).length === 0) return values;
  for (const [key, value] of Object.entries(styles)) {
    values = values.concat(`${key}: ${value} !important; `);
  }
  return values.trim();
};

const mergeVanillaCSS = (styles: IStyleElementCSSMap[], classNames: IStyle): string => {
  return styles.map(style => {
    if (style.value.length > 0) {
      return style.type === 'hover' ? (`
.${classNames[style.className]}${style.className === 'footer' ? ' button' : ''}:hover,
.${classNames[style.className]}${style.className === 'footer' ? ' button' : ''}:focus-visible {
  ${style.value}
}`) : (`
.${classNames[style.className]}${style.className === 'footer' ? ' button' : ''}:active {
  ${style.value}
}`);
    }
    return '';
  }).join('');
};

const getStyleElementCSS = (classNames: IStyle, userStyles: IUserStylesMap): string => {
  const buttonsHoverValues = convertToVanillaCSS(userStyles.buttonsHoverStyles);
  const buttonsActiveValues = convertToVanillaCSS(userStyles.buttonsActiveStyles);
  const confirmButtonHoverValues = convertToVanillaCSS(userStyles.confirmButtonHoverStyles);
  const confirmButtonActiveValues = convertToVanillaCSS(userStyles.confirmButtonActiveStyles);
  const cancelButtonHoverValues = convertToVanillaCSS(userStyles.cancelButtonHoverStyles);
  const cancelButtonActiveValues = convertToVanillaCSS(userStyles.cancelButtonActiveStyles);
  const closeButtonHoverValues = convertToVanillaCSS(userStyles.closeButtonHoverStyles);
  const closeButtonActiveValues = convertToVanillaCSS(userStyles.closeButtonActiveStyles);
  const styles = [
    { type: 'hover', className: 'footer', value: buttonsHoverValues },
    { type: 'active', className: 'footer', value: buttonsActiveValues },
    { type: 'hover', className: 'confirmButton', value: confirmButtonHoverValues },
    { type: 'active', className: 'confirmButton', value: confirmButtonActiveValues },
    { type: 'hover', className: 'cancelButton', value: cancelButtonHoverValues },
    { type: 'active', className: 'cancelButton', value: cancelButtonActiveValues },
    { type: 'hover', className: 'closeButton', value: closeButtonHoverValues },
    { type: 'active', className: 'closeButton', value: closeButtonActiveValues },
  ];
  return mergeVanillaCSS(styles, classNames);
};

export const Dialog = ({
  isDialogOpen,
  setIsDialogOpen,
  escKeyAction,
  closeButtonAction,
  confirmButtonAction,
  cancelButtonAction,
  dialogCloseAction,
  children,
  theme = 'light',
  dialogClassNames,
  innerClassNames,
  headerClassNames,
  titleClassNames,
  closeButtonClassNames,
  bodyClassNames,
  footerClassNames,
  confirmButtonClassNames,
  cancelButtonClassNames,
  title,
  confirmButtonText,
  cancelButtonText,
  showCloseButton = true,
  closeOnClickOutside = false,
  isConfirmButtonDisabled = false,
  isCancelButtonDisabled = false,
  minWidth,
  width,
  maxWidth,
  minHeight,
  height,
  maxHeight,
  padding,
  fontFamily,
  surfaceColor,
  onSurfaceColor,
  border,
  borderRadius,
  outline,
  boxShadow,
  titleFontSize,
  titleFontWeight,
  titleFontStyle,
  titleLineHeight,
  dialogStyles,
  headerStyles,
  bodyStyles,
  footerStyles,
  footerDirection,
  buttonsAlign,
  buttonsStyles,
  buttonsHoverStyles,
  buttonsActiveStyles,
  confirmButtonStyles,
  confirmButtonHoverStyles,
  confirmButtonActiveStyles,
  confirmButtonAriaLabel,
  confirmButtonOrder,
  cancelButtonStyles,
  cancelButtonHoverStyles,
  cancelButtonActiveStyles,
  cancelButtonAriaLabel,
  cancelButtonOrder,
  closeButtonStyles,
  closeButtonHoverStyles,
  closeButtonActiveStyles,
  closeButtonIcon,
  closeButtonIconStyles,
  closeButtonAriaLabel = 'close dialog',
  additionalFooterButtons,
}: IDialog) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (dialogRef.current && isDialogOpen) dialogRef.current.showModal();
    if (dialogRef.current && !isDialogOpen) dialogRef.current.close();
  }, [dialogRef, isDialogOpen]);

  useEffect((): void | (() => void) => {
    if (closeOnClickOutside) {
      const callback = (event: PointerEvent) => {
        if (innerRef.current && !innerRef.current.contains(event.target as Node)) {
          setIsDialogOpen(false);
        }
      };
      document.addEventListener('pointerdown', callback);
      return () => {
        document.removeEventListener('pointerdown', callback);
      };
    }
  }, [closeOnClickOutside, setIsDialogOpen]);

  const dialogUserStyles = {
    ...dialogStyles,
    '--minWidth': minWidth,
    '--width': width,
    '--maxWidth': maxWidth,
    '--fontFamily': fontFamily,
    '--surfaceColor': surfaceColor,
    '--onSurfaceColor': onSurfaceColor,
    '--border': border,
    '--borderRadius': borderRadius,
    '--outline': outline,
    '--boxShadow': boxShadow,
  } as IStyle;

  const innerUserStyles = {
    '--minHeight': minHeight,
    '--height': height,
    '--maxHeight': maxHeight,
    '--padding': padding,
  } as IStyle;

  const titleUserStyles = {
    '--titleFontSize': titleFontSize,
    '--titleFontWeight': titleFontWeight,
    '--titleFontStyle': titleFontStyle,
    '--titleLineHeight': titleLineHeight,
  } as IStyle;

  const footerButtonsAlign = getFooterButtonsAlign(buttonsAlign);
  const confirmActionButtonStyles = getButtonStyles(confirmButtonStyles, confirmButtonOrder);
  const cancelActionButtonStyles = getButtonStyles(cancelButtonStyles, cancelButtonOrder);
  const styleElementCss = getStyleElementCSS(styles, {
    buttonsHoverStyles,
    buttonsActiveStyles,
    confirmButtonHoverStyles,
    confirmButtonActiveStyles,
    cancelButtonHoverStyles,
    cancelButtonActiveStyles,
    closeButtonHoverStyles,
    closeButtonActiveStyles,
  } as IUserStylesMap);

  const footerUserStyles = {
    ...footerButtonsAlign,
    ...footerStyles,
    '--footerDirection': footerDirection,
  } as IStyle;

  const confirmButtonUserStyles = {
    ...buttonsStyles,
    ...confirmActionButtonStyles,
  };

  const cancelButtonUserStyles = {
    ...buttonsStyles,
    ...cancelActionButtonStyles,
  };

  const handleCloseEvent = () => {
    if (dialogCloseAction) dialogCloseAction();
  };

  const handleEscape = () => {
    if (escKeyAction) escKeyAction();
    setIsDialogOpen(false);
  };

  const handleClose = () => {
    if (closeButtonAction) closeButtonAction();
    setIsDialogOpen(false);
  };

  const handleConfirm = () => {
    if (confirmButtonAction) confirmButtonAction();
    setIsDialogOpen(false);
  };

  const handleCancel = () => {
    if (cancelButtonAction) cancelButtonAction();
    setIsDialogOpen(false);
  };

  return (
    <dialog
      ref={dialogRef}
      style={dialogUserStyles}
      onCancel={handleEscape}
      onClose={handleCloseEvent}
      className={`${styles[theme]} ${styles.dialog}${dialogClassNames
        ? ` ${dialogClassNames}` : ''}`}
    >
      {styleElementCss && (
        <style>{styleElementCss}</style>
      )}
      <div
        ref={innerRef}
        style={innerUserStyles}
        className={`${styles.inner}${innerClassNames
          ? ` ${innerClassNames}` : ''}`}
      >
        {(title || showCloseButton) && (
          <header
            style={headerStyles}
            className={`${styles.header}${headerClassNames
              ? ` ${headerClassNames}` : ''}`}
          >
            {title && (
              <h1
                style={titleUserStyles}
                className={`${styles.title}${titleClassNames
                  ? ` ${titleClassNames}` : ''}`}
              >
                {title}
              </h1>
            )}
            {showCloseButton && (
              <button
                type="button"
                style={closeButtonStyles}
                onClick={handleClose}
                aria-label={closeButtonAriaLabel}
                className={`${styles.closeButton}${closeButtonClassNames
                  ? ` ${closeButtonClassNames}` : ''}`}
              >
                {closeButtonIcon ? (
                  closeButtonIcon
                ) : (
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style={closeButtonIconStyles}>
                    <path d="M7.147 7.91 2.854 3.463l.959-.926 4.277 4.43 4.105-4.105.943.943-4.122 4.121 4.13 4.278-.959.926-4.113-4.26-4.27 4.268-.942-.943L7.147 7.91Z" />
                  </svg>
                )}
              </button>
            )}
          </header>
        )}
        {children && (
          <div
            style={bodyStyles}
            className={`${styles.body}${bodyClassNames
              ? ` ${bodyClassNames}` : ''}`}
          >
            {children}
          </div>
        )}
        {(confirmButtonText || cancelButtonText || additionalFooterButtons) && (
          <footer
            style={footerUserStyles}
            className={buttonsAlign === 'stretch'
              ? `${styles.footer} ${styles.footerStretch}${footerClassNames
                ? ` ${footerClassNames}` : ''}`
              : `${styles.footer}${footerClassNames
                ? ` ${footerClassNames}` : ''}`
            }
          >
            {additionalFooterButtons && additionalFooterButtons}
            {cancelButtonText && (
              <button
                type="button"
                style={cancelButtonUserStyles}
                onClick={handleCancel}
                disabled={isCancelButtonDisabled}
                aria-label={cancelButtonAriaLabel}
                className={`${styles.cancelButton}${cancelButtonClassNames
                  ? ` ${cancelButtonClassNames}` : ''}`}
              >
                {cancelButtonText}
              </button>
            )}
            {confirmButtonText && (
              <button
                type="button"
                style={confirmButtonUserStyles}
                onClick={handleConfirm}
                disabled={isConfirmButtonDisabled}
                aria-label={confirmButtonAriaLabel}
                className={`${styles.confirmButton}${confirmButtonClassNames
                  ? ` ${confirmButtonClassNames}` : ''}`}
              >
                {confirmButtonText}
              </button>
            )}
          </footer>
        )}
      </div>
    </dialog>
  );
};
