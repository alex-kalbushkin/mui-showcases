import { DialogActions as MuiDialogActions } from '@mui/material';
import { IDialogAction } from '../../../../types/dialog.types';
import { Button } from '../../../Button/Button';

import styles from '../../Dialog.module.scss';

interface IDialogActionsProps {
  actions: IDialogAction[];
}

export const DialogActions = ({ actions }: IDialogActionsProps) => {
  return (
    <MuiDialogActions className={styles.dialogActions}>
      {actions.map((action, index) => (
        <Button
          key={index}
          buttonType={action.buttonType}
          buttonColor={action.buttonColor}
          buttonVariant={action.buttonVariant}
          buttonSize={action.buttonSize}
          icon={action.icon}
          iconPosition={action.iconPosition}
          tooltip={action.tooltip}
          tooltipPlacement={action.tooltipPlacement}
          disabled={action.disabled}
          className={action.className}
          onClick={action.onClick}
        >
          {action.title}
        </Button>
      ))}
    </MuiDialogActions>
  );
};
