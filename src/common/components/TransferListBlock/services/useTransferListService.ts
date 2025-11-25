import { ITransferListItem } from '../../../types/transferList.types';

export function useTransferListService() {
  const transferListLeftItems: ITransferListItem[] = [
    { id: 1, label: 'Item 1' },
    { id: 2, label: 'Item 2' },
    { id: 3, label: 'Item 3' },
    { id: 4, label: 'Item 4' },
    { id: 5, label: 'Item 5' },
    { id: 6, label: 'Item 6' },
    { id: 7, label: 'Item 7 (Disabled)', disabled: true },
    { id: 8, label: 'Item 8' },
  ];

  const transferListRightItems: ITransferListItem[] = [
    { id: 9, label: 'Item 9' },
    { id: 10, label: 'Item 10' },
  ];

  return {
    transferListLeftItems,
    transferListRightItems,
  };
}
