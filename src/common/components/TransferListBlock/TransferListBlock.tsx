import { Box, Typography } from '@mui/material';
import classnames from 'classnames';
import { TransferList } from '../TransferList/TransferList';
import { ECommonSize } from '../../types/common.types';
import {
  ETransferListColor,
  ETransferListVariant,
} from '../../types/transferList.types';

import styles from './TransferListBlock.module.scss';
import { useTransferListService } from './services/useTransferListService';

interface ITransferListBlockProps {
  className?: string;
}

export const TransferListBlock = ({
  className = '',
}: ITransferListBlockProps) => {
  const { transferListLeftItems, transferListRightItems } =
    useTransferListService();

  return (
    <Box className={classnames(styles.baseComponentsBlock, className)}>
      <Typography variant='h5' className={styles.title}>
        Transfer List
      </Typography>

      <Box className={styles.transferListContainer}>
        <TransferList
          transferListSize={ECommonSize.Medium}
          transferListColor={ETransferListColor.Primary}
          transferListVariant={ETransferListVariant.Standard}
          leftTitle='Choices'
          rightTitle='Chosen'
          leftItems={transferListLeftItems}
          rightItems={transferListRightItems}
        />
      </Box>
    </Box>
  );
};
