import { Box } from '@mui/material';
import { Button } from '../../../Button/Button';
import { Dialog } from '../../../Dialog/Dialog';
import { Drawer } from '../../../Drawer/Drawer';
import { EButtonVariant } from '../../../../types/button.types';
import { EDrawerAnchor, EDrawerVariant } from '../../../../types/drawer.types';

import styles from '../../CommonComponentsBlock.module.scss';

interface IDrawerAndDialogProps {
  isControlsDisabled: boolean;
  isDrawerOpen: boolean;
  isDialogOpen: boolean;
  handleOpenDrawer: () => void;
  handleCloseDrawer: () => void;
  handleOpenDialog: () => void;
  handleCloseDialog: () => void;
}

export const DrawerAndDialogBlock = ({
  isControlsDisabled,
  isDrawerOpen,
  isDialogOpen,
  handleOpenDrawer,
  handleCloseDrawer,
  handleOpenDialog,
  handleCloseDialog,
}: IDrawerAndDialogProps) => {
  const { Contained } = EButtonVariant;
  const { Left } = EDrawerAnchor;
  const { Temporary } = EDrawerVariant;

  return (
    <>
      <Box className={styles.componentItem}>
        <Box className={styles.buttonGroup}>
          <Button
            buttonVariant={Contained}
            onClick={handleOpenDrawer}
            disabled={isControlsDisabled}
          >
            Open Drawer
          </Button>
          <Button
            buttonVariant={Contained}
            onClick={handleOpenDialog}
            disabled={isControlsDisabled}
          >
            Open Dialog
          </Button>
        </Box>
      </Box>

      <>
        <Drawer
          open={isDrawerOpen}
          onClose={handleCloseDrawer}
          drawerAnchor={Left}
          drawerVariant={Temporary}
          title='Drawer'
          contentText='Drawer text content'
        />

        <Dialog
          open={isDialogOpen}
          onClose={handleCloseDialog}
          title='Dialog'
          contentText='Dialog text content'
        />
      </>
    </>
  );
};
