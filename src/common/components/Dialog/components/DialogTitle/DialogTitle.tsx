import {
  DialogTitle as MuiDialogTitle,
  IconButton as MuiIconButton,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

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
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
            },
          }}
        >
          <CloseIcon />
        </MuiIconButton>
      )}
    </MuiDialogTitle>
  );
};
