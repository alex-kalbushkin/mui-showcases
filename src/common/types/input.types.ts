export enum EInputVariant {
  Outlined = 'outlined',
  Filled = 'filled',
}

export enum EInputColor {
  Primary = 'primary',
  Secondary = 'secondary',
  Error = 'error',
}

export enum EInputType {
  Default = 'default',
  WithLabel = 'withLabel',
}

export type TInputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
