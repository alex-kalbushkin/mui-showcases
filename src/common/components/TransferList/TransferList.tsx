import { Box } from '@mui/material';
import {
  ETransferListColor,
  ETransferListVariant,
  ITransferListItem,
} from '../../types/transferList.types';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';
import { CustomList } from './components/CustomList/CustomList';
import { CustomListArrowControls } from './components/CustomListArrowControls/CustomListArrowControls';
import { useTransferListDataService } from './services/useTransferListDataService';

import styles from './TransferList.module.scss';

interface ITransferListProps {
  transferListSize?: TSmallOrMediumSize;
  transferListColor?: ETransferListColor;
  transferListVariant?: ETransferListVariant;
  leftTitle?: string;
  rightTitle?: string;
  leftItems: ITransferListItem[];
  rightItems: ITransferListItem[];
  className?: string;
}

export const TransferList = ({
  transferListSize = ECommonSize.Medium,
  transferListColor = ETransferListColor.Primary,
  transferListVariant = ETransferListVariant.Standard,
  leftTitle = 'Choices',
  rightTitle = 'Chosen',
  leftItems,
  rightItems,
  className = '',
}: ITransferListProps) => {
  const {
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
  } = useTransferListDataService(leftItems, rightItems);

  return (
    <Box
      className={`${styles.transferList} ${className}`}
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        gap: 2,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <CustomList
        title={leftTitle}
        items={left}
        checkedItems={leftChecked}
        transferListVariant={transferListVariant}
        transferListColor={transferListColor}
        transferListSize={transferListSize}
        handleToggle={handleToggle}
        handleToggleAll={handleToggleAll}
        numberOfChecked={numberOfChecked}
      />

      <CustomListArrowControls
        transferListSize={transferListSize}
        leftChecked={leftChecked}
        rightChecked={rightChecked}
        left={left}
        right={right}
        handleCheckedRight={handleCheckedRight}
        handleMoveAllRight={handleMoveAllRight}
        handleCheckedLeft={handleCheckedLeft}
        handleMoveAllLeft={handleMoveAllLeft}
      />

      <CustomList
        title={rightTitle}
        items={right}
        checkedItems={rightChecked}
        transferListVariant={transferListVariant}
        transferListColor={transferListColor}
        transferListSize={transferListSize}
        handleToggle={handleToggle}
        handleToggleAll={handleToggleAll}
        numberOfChecked={numberOfChecked}
      />
    </Box>
  );
};
