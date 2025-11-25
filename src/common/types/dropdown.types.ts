export enum EDropdownVariant {
  Outlined = 'outlined',
  Filled = 'filled',
  Standard = 'standard',
}

export enum EDropdownColor {
  Primary = 'primary',
  Secondary = 'secondary',
  Error = 'error',
}

export enum EDropdownType {
  Default = 'default',
  WithLabel = 'withLabel',
}

export type TDropdownChangeEvent =
  | React.ChangeEvent<HTMLInputElement>
  | (Event & {
      target: {
        value: unknown;
        name: string;
      };
    });

export interface IDropdownOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}
