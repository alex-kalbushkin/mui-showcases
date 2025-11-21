import { ReactNode } from 'react';

export enum ETableSize {
  Small = 'small',
  Medium = 'medium',
}

export enum ETableVariant {
  Standard = 'standard',
  Outlined = 'outlined',
}

export enum ETableStickyHeader {
  Enabled = 'enabled',
  Disabled = 'disabled',
}

export interface ITableColumn<
  T extends Record<string, unknown> = Record<string, unknown>
> {
  id: string & keyof T;
  label: string;
  minWidth?: number;
  align?: 'right' | 'left' | 'center';
  format?: (value: unknown, row: T) => ReactNode;
}

export interface ITableRow<T = Record<string, unknown>> {
  id: string | number;
  data: T;
}
