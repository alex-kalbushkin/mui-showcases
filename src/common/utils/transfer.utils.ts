import { RefObject, startTransition } from 'react';
import {
  ITransferListItem,
  IMoveItemsResult,
} from '../types/transferList.types';

function filterListItemsById(
  listItem: ITransferListItem,
  secondList: ITransferListItem[]
) {
  return secondList.findIndex((item) => item.id === listItem.id);
}

export function not(
  firstList: ITransferListItem[],
  secondList: ITransferListItem[]
) {
  return firstList.filter(
    (value) => filterListItemsById(value, secondList) === -1
  );
}

export function intersection(
  firstList: ITransferListItem[],
  secondList: ITransferListItem[]
) {
  return firstList.filter(
    (value) => filterListItemsById(value, secondList) !== -1
  );
}

export function union(
  firstList: ITransferListItem[],
  secondList: ITransferListItem[]
) {
  return [...firstList, ...not(secondList, firstList)];
}

export function sortItemsById(items: ITransferListItem[]): ITransferListItem[] {
  return [...items].sort((a, b) => {
    return a.id - b.id;
  });
}

function getItemsKeyAsString(items: ITransferListItem[]) {
  return items
    .map((item) => item.id)
    .sort((a, b) => a - b)
    .join(',');
}

export function syncChangedPropsToState(
  newItems: ITransferListItem[],
  prevKeyRef: RefObject<string>,
  setState: (items: ITransferListItem[]) => void
) {
  const newKey = getItemsKeyAsString(newItems);

  if (prevKeyRef.current !== newKey) {
    prevKeyRef.current = newKey;

    startTransition(() => {
      setState(newItems);
    });
  }
}

export function moveItems(
  sourceList: ITransferListItem[],
  targetList: ITransferListItem[],
  itemsToMove: ITransferListItem[]
): IMoveItemsResult {
  const newSource = sortItemsById(not(sourceList, itemsToMove));
  const newTarget = sortItemsById(targetList.concat(itemsToMove));

  return {
    newSource,
    newTarget,
  };
}
