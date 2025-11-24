export enum ETransferListColor {
  Primary = 'primary',
  Secondary = 'secondary',
  Default = 'default',
}

export enum ETransferListVariant {
  Standard = 'standard',
  Outlined = 'outlined',
}

export interface ITransferListItem {
  id: number;
  label: string;
  disabled?: boolean;
}

export interface IMoveItemsResult {
  newSource: ITransferListItem[];
  newTarget: ITransferListItem[];
}
