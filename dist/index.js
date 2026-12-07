import React, { useRef, useEffect } from 'react';

function styleInject(css, ref) {
  if ( ref === void 0 ) ref = {};
  var insertAt = ref.insertAt;

  if (typeof document === 'undefined') { return; }

  var head = document.head || document.getElementsByTagName('head')[0];
  var style = document.createElement('style');
  style.type = 'text/css';

  if (insertAt === 'top') {
    if (head.firstChild) {
      head.insertBefore(style, head.firstChild);
    } else {
      head.appendChild(style);
    }
  } else {
    head.appendChild(style);
  }

  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    style.appendChild(document.createTextNode(css));
  }
}

var css_248z = ".styles-module_light__-Yxpk {\n  color-scheme: light;\n  --surfaceColorScheme: var(--surfaceColor, #fff);\n  --onSurfaceColorScheme: var(--onSurfaceColor, #141414);\n  --closeButtonColorScheme: #3d3d3d;\n  --closeButtonHoverColorScheme: #f5f5f5;\n  --closeButtonActiveColorScheme: #ebebeb;\n  --confirmButtonColorScheme: var(--surfaceColor, #fff);\n  --confirmButtonBgColorScheme: var(--onSurfaceColor, #141414);\n  --confirmButtonHoverBgColorScheme: #3a3a3a;\n  --confirmButtonActiveBgColorScheme: var(--onSurfaceColor, #141414);\n  --cancelButtonColorScheme: var(--onSurfaceColor, #141414);\n  --cancelButtonBgColorScheme: #f5f5f5;\n  --cancelButtonHoverBgColorScheme: #ebebeb;\n  --cancelButtonActiveBgColorScheme: #e0e0e0;\n}\n\n.styles-module_light__-Yxpk::backdrop {\n  --overlayScheme: var(--dialogBackdropLight, rgba(0,0,0,.32));\n}\n\n.styles-module_dark__iZs3I {\n  color-scheme: dark;\n  --surfaceColorScheme: var(--surfaceColor, #292929);\n  --onSurfaceColorScheme: var(--onSurfaceColor, #e0e0e0);\n  --closeButtonColorScheme: #d6d6d6;\n  --closeButtonHoverColorScheme: #3a3a3a;\n  --closeButtonActiveColorScheme: #141414;\n  --confirmButtonColorScheme: #141414;\n  --confirmButtonBgColorScheme: #f5f5f5;\n  --confirmButtonHoverBgColorScheme: #ebebeb;\n  --confirmButtonActiveBgColorScheme: var(--onSurfaceColor, #e0e0e0);\n  --cancelButtonColorScheme: var(--onSurfaceColor, #e0e0e0);\n  --cancelButtonBgColorScheme: #1f1f1f;\n  --cancelButtonHoverBgColorScheme: #3a3a3a;\n  --cancelButtonActiveBgColorScheme: #141414;\n}\n\n.styles-module_dark__iZs3I::backdrop {\n  --overlayScheme: var(--dialogBackdropDark, rgba(0,0,0,.48));\n}\n\n.styles-module_dialog__qMeos,\n.styles-module_dialog__qMeos *,\n.styles-module_dialog__qMeos::before,\n.styles-module_dialog__qMeos::after,\n.styles-module_dialog__qMeos ::before,\n.styles-module_dialog__qMeos ::after {\n  box-sizing: border-box;\n}\n\n.styles-module_dialog__qMeos {\n  min-width: var(--minWidth, 320px);\n  width: var(--width, 380px);\n  max-width: var(--maxWidth, 95dvw);\n  padding: 0;\n  font-family: var(--fontFamily, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Ubuntu, 'Helvetica Neue', sans-serif);\n  color: var(--onSurfaceColorScheme);\n  background-color: var(--surfaceColorScheme);\n  border: var(--border);\n  border-radius: var(--borderRadius, 8px);\n  outline: var(--outline);\n  box-shadow: var(--boxShadow);\n}\n\n.styles-module_dialog__qMeos::backdrop {\n  background-color: var(--overlayScheme);\n}\n\n.styles-module_inner__I39Du {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-height: var(--minHeight);\n  height: var(--height, auto);\n  max-height: var(--maxHeight);\n  padding: var(--padding, 1rem);\n}\n\n.styles-module_header__2msgj {\n  display: flex;\n  gap: 1rem;\n  align-items: flex-start;\n}\n\n.styles-module_title__Vedzp {\n  margin: 0;\n  padding-block-end: 1rem;\n  text-wrap: balance;\n  font-size: var(--titleFontSize, 1.125rem);\n  font-weight: var(--titleFontWeight, 700);\n  font-style: var(--titleFontStyle, normal);\n  line-height: var(--titleLineHeight, 1.33);\n}\n\n.styles-module_closeButton__hbqbL {\n  position: relative;\n  top: -0.5rem;\n  right: -0.5rem;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  margin-inline-start: auto;\n  padding: .5rem;\n  color: var(--closeButtonColorScheme);\n  background-color: transparent;\n  border: none;\n  border-radius: var(--closeButtonBorderRadius, 4px);\n  cursor: pointer;\n  transition:\n    color .15s, background-color .15s,\n    border-color .15s, outline-color .15s, box-shadow .15s;\n}\n\n.styles-module_closeButton__hbqbL:hover,\n.styles-module_closeButton__hbqbL:focus-visible {\n  background-color: var(--closeButtonHoverColorScheme);\n}\n\n.styles-module_closeButton__hbqbL:active {\n  background-color: var(--closeButtonActiveColorScheme);\n}\n\n.styles-module_body__u1SN8 {\n  padding-block-end: 1rem;\n}\n\n.styles-module_dialog__qMeos p {\n  margin-block: 0;\n  font-weight: var(--paragraphFontWeight, 500);\n  line-height: var(--paragraphLineHeight, 1.5);\n}\n\n.styles-module_footer__0lM5Y {\n  display: flex;\n  flex-direction: var(--footerDirection, row);\n  justify-content: var(--buttonsAlign, flex-end);\n  gap: .5rem;\n  margin-block-start: auto;\n  padding-block-start: 1rem;\n}\n\n.styles-module_footer__0lM5Y button {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: .5rem 1rem;\n  font-family: inherit;\n  font-size: .875rem;\n  font-weight: 500;\n  line-height: var(--actionButtonLineHeight, 1.71);\n  border: none;\n  border-radius: 4px;\n  cursor: pointer;\n  transition:\n    color .15s, background-color .15s,\n    border-color .15s, outline-color .15s, box-shadow .15s;\n}\n\n.styles-module_footer__0lM5Y button:disabled {\n  pointer-events: none;\n  opacity: .32;\n}\n\n.styles-module_footerStretch__Pvoje button {\n  flex: 1;\n}\n\n.styles-module_confirmButton__3eAkF {\n  color: var(--confirmButtonColorScheme);\n  background-color: var(--confirmButtonBgColorScheme);\n}\n\n.styles-module_confirmButton__3eAkF:hover,\n.styles-module_confirmButton__3eAkF:focus-visible {\n  background-color: var(--confirmButtonHoverBgColorScheme);\n}\n\n.styles-module_confirmButton__3eAkF:active {\n  background-color: var(--confirmButtonActiveBgColorScheme);\n}\n\n.styles-module_cancelButton__uWYiO {\n  color: var(--cancelButtonColorScheme);\n  background-color: var(--cancelButtonBgColorScheme);\n}\n\n.styles-module_cancelButton__uWYiO:hover,\n.styles-module_cancelButton__uWYiO:focus-visible {\n  background-color: var(--cancelButtonHoverBgColorScheme);\n}\n\n.styles-module_cancelButton__uWYiO:active {\n  background-color: var(--cancelButtonActiveBgColorScheme);\n}\n";
var styles = {"light":"styles-module_light__-Yxpk","dark":"styles-module_dark__iZs3I","dialog":"styles-module_dialog__qMeos","inner":"styles-module_inner__I39Du","header":"styles-module_header__2msgj","title":"styles-module_title__Vedzp","closeButton":"styles-module_closeButton__hbqbL","body":"styles-module_body__u1SN8","footer":"styles-module_footer__0lM5Y","footerStretch":"styles-module_footerStretch__Pvoje","confirmButton":"styles-module_confirmButton__3eAkF","cancelButton":"styles-module_cancelButton__uWYiO"};
styleInject(css_248z);

const getFooterButtonsAlign = (align) => {
    if (!align)
        return {};
    if (align === 'center')
        return { '--buttonsAlign': align };
    if (align === 'start' || align === 'end')
        return { '--buttonsAlign': `flex-${align}` };
    if (align === 'between' || align === 'around' || align === 'evenly')
        return { '--buttonsAlign': `space-${align}` };
    return {};
};
const getButtonStyles = (styles, order) => {
    let buttonStyles = {};
    if (styles)
        buttonStyles = { ...styles };
    if (order)
        buttonStyles = { ...styles, order };
    return buttonStyles;
};
const convertToVanillaCSS = (styles) => {
    let values = '';
    if (!styles || Object.keys(styles).length === 0)
        return values;
    for (const [key, value] of Object.entries(styles)) {
        values = values.concat(`${key}: ${value} !important; `);
    }
    return values.trim();
};
const mergeVanillaCSS = (styles, classNames) => {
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
const getStyleElementCSS = (classNames, userStyles) => {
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
const Dialog = ({ isDialogOpen, setIsDialogOpen, escKeyAction, closeButtonAction, confirmButtonAction, cancelButtonAction, dialogCloseAction, children, theme = 'light', dialogClassNames, innerClassNames, headerClassNames, titleClassNames, closeButtonClassNames, bodyClassNames, footerClassNames, confirmButtonClassNames, cancelButtonClassNames, title, confirmButtonText, cancelButtonText, showCloseButton = true, closeOnClickOutside = false, isConfirmButtonDisabled = false, isCancelButtonDisabled = false, minWidth, width, maxWidth, minHeight, height, maxHeight, padding, fontFamily, surfaceColor, onSurfaceColor, border, borderRadius, outline, boxShadow, titleFontSize, titleFontWeight, titleFontStyle, titleLineHeight, dialogStyles, headerStyles, bodyStyles, footerStyles, footerDirection, buttonsAlign, buttonsStyles, buttonsHoverStyles, buttonsActiveStyles, confirmButtonStyles, confirmButtonHoverStyles, confirmButtonActiveStyles, confirmButtonAriaLabel, confirmButtonOrder, cancelButtonStyles, cancelButtonHoverStyles, cancelButtonActiveStyles, cancelButtonAriaLabel, cancelButtonOrder, closeButtonStyles, closeButtonHoverStyles, closeButtonActiveStyles, closeButtonIcon, closeButtonIconStyles, closeButtonAriaLabel = 'close dialog', additionalFooterButtons, }) => {
    const dialogRef = useRef(null);
    const innerRef = useRef(null);
    useEffect(() => {
        if (dialogRef.current && isDialogOpen)
            dialogRef.current.showModal();
        if (dialogRef.current && !isDialogOpen)
            dialogRef.current.close();
    }, [dialogRef, isDialogOpen]);
    useEffect(() => {
        if (closeOnClickOutside) {
            const callback = (event) => {
                if (innerRef.current && !innerRef.current.contains(event.target)) {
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
    };
    const innerUserStyles = {
        '--minHeight': minHeight,
        '--height': height,
        '--maxHeight': maxHeight,
        '--padding': padding,
    };
    const titleUserStyles = {
        '--titleFontSize': titleFontSize,
        '--titleFontWeight': titleFontWeight,
        '--titleFontStyle': titleFontStyle,
        '--titleLineHeight': titleLineHeight,
    };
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
    });
    const footerUserStyles = {
        ...footerButtonsAlign,
        ...footerStyles,
        '--footerDirection': footerDirection,
    };
    const confirmButtonUserStyles = {
        ...buttonsStyles,
        ...confirmActionButtonStyles,
    };
    const cancelButtonUserStyles = {
        ...buttonsStyles,
        ...cancelActionButtonStyles,
    };
    const handleCloseEvent = () => {
        if (dialogCloseAction)
            dialogCloseAction();
    };
    const handleEscape = () => {
        if (escKeyAction)
            escKeyAction();
        setIsDialogOpen(false);
    };
    const handleClose = () => {
        if (closeButtonAction)
            closeButtonAction();
        setIsDialogOpen(false);
    };
    const handleConfirm = () => {
        if (confirmButtonAction)
            confirmButtonAction();
        setIsDialogOpen(false);
    };
    const handleCancel = () => {
        if (cancelButtonAction)
            cancelButtonAction();
        setIsDialogOpen(false);
    };
    return (React.createElement("dialog", { ref: dialogRef, style: dialogUserStyles, onCancel: handleEscape, onClose: handleCloseEvent, className: `${styles[theme]} ${styles.dialog}${dialogClassNames
            ? ` ${dialogClassNames}` : ''}` },
        styleElementCss && (React.createElement("style", null, styleElementCss)),
        React.createElement("div", { ref: innerRef, style: innerUserStyles, className: `${styles.inner}${innerClassNames
                ? ` ${innerClassNames}` : ''}` },
            (title || showCloseButton) && (React.createElement("header", { style: headerStyles, className: `${styles.header}${headerClassNames
                    ? ` ${headerClassNames}` : ''}` },
                title && (React.createElement("h1", { style: titleUserStyles, className: `${styles.title}${titleClassNames
                        ? ` ${titleClassNames}` : ''}` }, title)),
                showCloseButton && (React.createElement("button", { type: "button", style: closeButtonStyles, onClick: handleClose, "aria-label": closeButtonAriaLabel, className: `${styles.closeButton}${closeButtonClassNames
                        ? ` ${closeButtonClassNames}` : ''}` }, closeButtonIcon ? (closeButtonIcon) : (React.createElement("svg", { width: "16", height: "16", viewBox: "0 0 16 16", fill: "currentColor", "aria-hidden": "true", style: closeButtonIconStyles },
                    React.createElement("path", { d: "M7.147 7.91 2.854 3.463l.959-.926 4.277 4.43 4.105-4.105.943.943-4.122 4.121 4.13 4.278-.959.926-4.113-4.26-4.27 4.268-.942-.943L7.147 7.91Z" }))))))),
            children && (React.createElement("div", { style: bodyStyles, className: `${styles.body}${bodyClassNames
                    ? ` ${bodyClassNames}` : ''}` }, children)),
            (confirmButtonText || cancelButtonText || additionalFooterButtons) && (React.createElement("footer", { style: footerUserStyles, className: buttonsAlign === 'stretch'
                    ? `${styles.footer} ${styles.footerStretch}${footerClassNames
                        ? ` ${footerClassNames}` : ''}`
                    : `${styles.footer}${footerClassNames
                        ? ` ${footerClassNames}` : ''}` },
                additionalFooterButtons && additionalFooterButtons,
                cancelButtonText && (React.createElement("button", { type: "button", style: cancelButtonUserStyles, onClick: handleCancel, disabled: isCancelButtonDisabled, "aria-label": cancelButtonAriaLabel, className: `${styles.cancelButton}${cancelButtonClassNames
                        ? ` ${cancelButtonClassNames}` : ''}` }, cancelButtonText)),
                confirmButtonText && (React.createElement("button", { type: "button", style: confirmButtonUserStyles, onClick: handleConfirm, disabled: isConfirmButtonDisabled, "aria-label": confirmButtonAriaLabel, className: `${styles.confirmButton}${confirmButtonClassNames
                        ? ` ${confirmButtonClassNames}` : ''}` }, confirmButtonText)))))));
};

export { Dialog };
