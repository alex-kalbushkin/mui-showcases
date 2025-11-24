export enum EDrawerAnchor {
  Left = 'left',
  Right = 'right',
  Top = 'top',
  Bottom = 'bottom',
}

export enum EDrawerVariant {
  Permanent = 'permanent',
  Persistent = 'persistent',
  Temporary = 'temporary',
}

export enum EDrawerActionVariant {
  Text = 'text',
  Outlined = 'outlined',
  Contained = 'contained',
}
export enum EDrawerActionColor {
  Primary = 'primary',
  Secondary = 'secondary',
  Error = 'error',
}

export interface IDrawerAction {
  label: string;
  variant?: EDrawerActionVariant;
  color?: EDrawerActionColor;
  onClick: () => void;
}
