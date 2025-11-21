import {
  DialogTitle as MuiDialogTitle,
  IconButton as MuiIconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

import { HOVER_OVERLAY_LIGHT } from '../../../../styles/colors.constants';
import styles from '../../Dialog.module.scss';

interface IDialogTitleProps {
  showCloseButton?: boolean;
  title?: string;
  handleClose: () => void;
}

export const DialogTitle = ({
  showCloseButton,
  title = '',
  handleClose,
}: IDialogTitleProps) => {
  return (
    <MuiDialogTitle className={styles.dialogTitle}>
      {title && <span className={styles.titleText}>{title}</span>}
      {showCloseButton && (
        <MuiIconButton
          aria-label='close'
          onClick={handleClose}
          className={styles.closeButton}
          sx={{
            color: (theme) => theme.palette.text.primary,
            '&:hover': {
              backgroundColor: HOVER_OVERLAY_LIGHT,
            },
          }}
        >
          <CloseIcon />
        </MuiIconButton>
      )}
    </MuiDialogTitle>
  );
};
