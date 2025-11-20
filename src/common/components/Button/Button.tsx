import MuiButton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import MuiTooltip from '@mui/material/Tooltip';
import classnames from 'classnames';
import { ReactNode } from 'react';
import {
  EButtonColor,
  EButtonSize,
  EButtonType,
  EButtonVariant,
  EIconPosition,
} from '../../types/button.types';
import { ETooltipPlacement } from '../../types/tooltip.types';

import styles from './Button.module.scss';

interface IButtonProps
  extends Omit<MuiButtonProps, 'size' | 'variant' | 'color'> {
  buttonSize?: EButtonSize;
  buttonVariant?: EButtonVariant;
  buttonColor?: EButtonColor;
  buttonType?: EButtonType;
  icon?: ReactNode;
  iconPosition?: EIconPosition;
  children?: ReactNode;
  tooltip?: string;
  tooltipDelayTime?: number;
  tooltipPlacement?: ETooltipPlacement;
  additionalClickHandler?: (
    event: React.MouseEvent<HTMLButtonElement>
  ) => Promise<void> | void;
}

export const Button = ({
  buttonSize = EButtonSize.Medium,
  buttonVariant = EButtonVariant.Contained,
  buttonColor = EButtonColor.Primary,
  buttonType = EButtonType.Common,
  icon,
  iconPosition = EIconPosition.Start,
  children,
  className = '',
  tooltip,
  tooltipDelayTime,
  tooltipPlacement = ETooltipPlacement.Bottom,
  additionalClickHandler,
  ...muiProps
}: IButtonProps) => {
  const { Small, Medium, Large } = EButtonSize;
  const { Contained, Outlined, Text } = EButtonVariant;
  const { Primary, Secondary, Error } = EButtonColor;
  const { Navigation, Common, Dark, Narrow, WithIcon } = EButtonType;
  const { Start, End } = EIconPosition;

  const buttonCalculatedClassnames: Record<string, boolean> = {
    [styles.small]: buttonSize === Small,
    [styles.medium]: buttonSize === Medium,
    [styles.large]: buttonSize === Large,
    [styles.contained]: buttonVariant === Contained,
    [styles.outlined]: buttonVariant === Outlined,
    [styles.text]: buttonVariant === Text,
    [styles.primary]: buttonColor === Primary,
    [styles.secondary]: buttonColor === Secondary,
    [styles.error]: buttonColor === Error,
    [styles.navigation]: buttonType === Navigation,
    [styles.common]: buttonType === Common,
    [styles.dark]: buttonType === Dark,
    [styles.narrow]: buttonType === Narrow,
    [styles.withIcon]: buttonType === WithIcon,
  };

  const startIcon = icon && iconPosition === Start ? icon : undefined;
  const endIcon = icon && iconPosition === End ? icon : undefined;

  return (
    <MuiTooltip
      title={tooltip || ''}
      aria-label={tooltip}
      disableHoverListener={!tooltip}
      enterDelay={tooltipDelayTime || 500}
      placement={tooltipPlacement || 'bottom'}
    >
      <div className={styles.buttonContainer}>
        <MuiButton
          {...muiProps}
          variant={buttonVariant}
          color={buttonColor}
          size={buttonSize}
          sx={{
            '&.MuiButton-root': {
              margin: 0,
            },
          }}
          className={classnames(
            styles.customButton,
            buttonCalculatedClassnames,
            className
          )}
          startIcon={startIcon}
          endIcon={endIcon}
          onClick={(event) => {
            muiProps.onClick?.(event);
            additionalClickHandler?.(event);
          }}
        >
          {children}
        </MuiButton>
      </div>
    </MuiTooltip>
  );
};
