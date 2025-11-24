import { Box, Button } from '@mui/material';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';
import KeyboardDoubleArrowLeftIcon from '@mui/icons-material/KeyboardDoubleArrowLeft';
import { TSmallOrMediumSize } from '../../../../types/common.types';
import { ITransferListItem } from '../../../../types/transferList.types';

import styles from '../../TransferList.module.scss';

interface ICustomListArrowControlsProps {
  transferListSize: TSmallOrMediumSize;
  leftChecked: ITransferListItem[];
  rightChecked: ITransferListItem[];
  left: ITransferListItem[];
  right: ITransferListItem[];
  handleCheckedRight: () => void;
  handleMoveAllRight: () => void;
  handleCheckedLeft: () => void;
  handleMoveAllLeft: () => void;
}

export const CustomListArrowControls = ({
  transferListSize,
  leftChecked,
  rightChecked,
  left,
  right,
  handleCheckedRight,
  handleMoveAllRight,
  handleCheckedLeft,
  handleMoveAllLeft,
}: ICustomListArrowControlsProps) => {
  return (
    <Box className={styles.buttonContainer}>
      <Button
        variant='outlined'
        size={transferListSize}
        onClick={handleCheckedRight}
        disabled={leftChecked.length === 0}
        aria-label='move selected right'
        className={styles.transferButton}
      >
        <ChevronRightIcon />
      </Button>
      <Button
        variant='outlined'
        size={transferListSize}
        onClick={handleMoveAllRight}
        disabled={left.length === 0}
        aria-label='move all right'
        className={styles.transferButton}
      >
        <KeyboardDoubleArrowRightIcon />
      </Button>
      <Button
        variant='outlined'
        size={transferListSize}
        onClick={handleMoveAllLeft}
        disabled={right.length === 0}
        aria-label='move all left'
        className={styles.transferButton}
      >
        <KeyboardDoubleArrowLeftIcon />
      </Button>
      <Button
        variant='outlined'
        size={transferListSize}
        onClick={handleCheckedLeft}
        disabled={rightChecked.length === 0}
        aria-label='move selected left'
        className={styles.transferButton}
      >
        <ChevronLeftIcon />
      </Button>
    </Box>
  );
};
