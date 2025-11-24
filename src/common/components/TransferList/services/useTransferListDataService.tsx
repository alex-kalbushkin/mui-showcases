import { useEffect, useRef, useState } from 'react';
import { ITransferListItem } from '../../../types/transferList.types';
import {
  intersection,
  moveItems,
  not,
  sortItemsById,
  syncChangedPropsToState,
  union,
} from '../../../utils/transfer.utils';

export function useTransferListDataService(
  leftItems: ITransferListItem[],
  rightItems: ITransferListItem[]
) {
  const [checked, setChecked] = useState<ITransferListItem[]>([]);
  const [left, setLeft] = useState<ITransferListItem[]>(leftItems);
  const [right, setRight] = useState<ITransferListItem[]>(rightItems);

  const prevLeftItemsRef = useRef<string>('');
  const prevRightItemsRef = useRef<string>('');

  useEffect(() => {
    const sortedLeftItems = sortItemsById(leftItems);
    syncChangedPropsToState(sortedLeftItems, prevLeftItemsRef, setLeft);
  }, [leftItems]);

  useEffect(() => {
    const sortedRightItems = sortItemsById(rightItems);
    syncChangedPropsToState(sortedRightItems, prevRightItemsRef, setRight);
  }, [rightItems]);

  const leftChecked = intersection(checked, left);
  const rightChecked = intersection(checked, right);

  const handleToggle = (value: ITransferListItem) => () => {
    const currentIndex = checked.findIndex((item) => item.id === value.id);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  const numberOfChecked = (items: ITransferListItem[]) =>
    intersection(checked, items).length;

  const handleToggleAll = (items: ITransferListItem[]) => () => {
    if (numberOfChecked(items) === items.length) {
      setChecked(not(checked, items));
    } else {
      setChecked(union(checked, items));
    }
  };

  const handleCheckedRight = () => {
    const { newSource, newTarget } = moveItems(left, right, leftChecked);

    setLeft(newSource);
    setRight(newTarget);
    setChecked(not(checked, leftChecked));
  };

  const handleCheckedLeft = () => {
    const { newSource, newTarget } = moveItems(right, left, rightChecked);

    setRight(newSource);
    setLeft(newTarget);
    setChecked(not(checked, rightChecked));
  };

  const handleMoveAllRight = () => {
    const { newSource, newTarget } = moveItems(left, right, left);

    setLeft(newSource);
    setRight(newTarget);
    setChecked(not(checked, left));
  };

  const handleMoveAllLeft = () => {
    const { newSource, newTarget } = moveItems(right, left, right);

    setRight(newSource);
    setLeft(newTarget);
    setChecked(not(checked, right));
  };

  return {
    left,
    right,
    leftChecked,
    rightChecked,
    handleToggle,
    handleToggleAll,
    handleCheckedRight,
    handleCheckedLeft,
    handleMoveAllRight,
    handleMoveAllLeft,
    numberOfChecked,
  };
}
