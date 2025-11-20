import {
  DialogContent as MuiDialogContent,
  DialogContentText as MuiDialogContentText,
} from '@mui/material';
import { ReactNode } from 'react';

import styles from '../../Dialog.module.scss';

interface IDialogContentProps {
  contentText?: string;
  content?: ReactNode;
  children?: ReactNode;
}

export const DialogContent = ({
  contentText,
  content,
  children,
}: IDialogContentProps) => {
  return (
    <MuiDialogContent className={styles.dialogContent}>
      {contentText && (
        <MuiDialogContentText className={styles.contentText}>
          {contentText}
        </MuiDialogContentText>
      )}
      {content}
      {children}
    </MuiDialogContent>
  );
};
