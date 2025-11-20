import {
  DialogProps as MuiDialogProps,
  Dialog as MuiDialog,
} from '@mui/material';
import classnames from 'classnames';
import { ReactNode } from 'react';
import {
  EDialogMaxWidth,
  EDialogSize,
  EDialogType,
  IDialogAction,
} from '../../types/dialog.types';

import styles from './Dialog.module.scss';
import { DialogTitle } from './components/DialogTitle/DialogTitle';
import { DialogContent } from './components/DialogContent/DialogContent';
import { DialogActions } from './components/DialogActions/DialogActions';

interface IDialogProps extends Omit<MuiDialogProps, 'maxWidth' | 'content'> {
  dialogSize?: EDialogSize;
  dialogType?: EDialogType;
  maxWidth?: EDialogMaxWidth;
  title?: string;
  content?: ReactNode;
  contentText?: string;
  actions?: IDialogAction[];
  showCloseButton?: boolean;
  className?: string;
  paperClassName?: string;
  onClose?: () => void;
}

export const Dialog = ({
  dialogSize = EDialogSize.Medium,
  dialogType = EDialogType.Default,
  maxWidth = EDialogMaxWidth.SM,
  title,
  content,
  contentText,
  actions = [],
  showCloseButton = true,
  className = '',
  paperClassName = '',
  children,
  open,
  onClose,
  ...muiProps
}: IDialogProps) => {
  const { Small, Medium, Large } = EDialogSize;
  const { Confirmation, Form } = EDialogType;

  const dialogCalculatedClassnames: Record<string, boolean> = {
    [styles.small]: dialogSize === Small,
    [styles.medium]: dialogSize === Medium,
    [styles.large]: dialogSize === Large,
    [styles.confirmation]: dialogType === Confirmation,
    [styles.form]: dialogType === Form,
  };

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <MuiDialog
      {...muiProps}
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      className={classnames(styles.dialogContainer, className)}
      slotProps={{
        paper: {
          className: classnames(
            styles.dialogPaper,
            dialogCalculatedClassnames,
            paperClassName
          ),
        },
      }}
    >
      {(title || showCloseButton) && (
        <DialogTitle
          showCloseButton={showCloseButton}
          title={title}
          handleClose={handleClose}
        />
      )}

      <DialogContent
        contentText={contentText}
        content={content}
        children={children}
      />

      {actions?.length > 0 && <DialogActions actions={actions} />}
    </MuiDialog>
  );
};
