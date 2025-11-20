import { ReactNode } from 'react';
import {
  EButtonColor,
  EButtonType,
  EButtonVariant,
  EIconPosition,
} from './button.types';
import { ECommonSize } from './common.types';
import { ETooltipPlacement } from './tooltip.types';

export enum EDialogSize {
  Small = 'sm',
  Medium = 'md',
  Large = 'lg',
}

export enum EDialogType {
  Default = 'default',
  Confirmation = 'confirmation',
  Form = 'form',
}

export enum EDialogMaxWidth {
  XS = 'xs',
  SM = 'sm',
  MD = 'md',
  LG = 'lg',
}

export interface IDialogAction {
  title: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  buttonType?: EButtonType;
  buttonColor?: EButtonColor;
  buttonVariant?: EButtonVariant;
  buttonSize?: ECommonSize;
  icon?: ReactNode;
  iconPosition?: EIconPosition;
  tooltip?: string;
  tooltipPlacement?: ETooltipPlacement;
  disabled?: boolean;
  className?: string;
}
