import { Box, Typography } from '@mui/material';
import classnames from 'classnames';
import { Checkbox } from '../Checkbox/Checkbox';
import { Dropdown } from '../Dropdown/Dropdown';
import { Input } from '../Input/Input';
import { ECheckboxType } from '../../types/checkbox.types';
import { EInputType } from '../../types/input.types';
import { EDropdownType } from '../../types/dropdown.types';
import { ECommonTheme } from '../../types/common.types';
import { ChangeBackground } from './components/ChangeBackground/ChangeBackground';
import { DrawerAndDialogBlock } from './components/DrawerAndDialogBlock/DrawerAndDialogBlock';
import { useCommonComponentsService } from './services/useCommonComponentsService';

import styles from './CommonComponentsBlock.module.scss';

interface ICommonComponentsBlockProps {
  className?: string;
}

export const CommonComponentsBlock = ({
  className = '',
}: ICommonComponentsBlockProps) => {
  const { Light } = ECommonTheme;

  const {
    isDrawerOpen,
    isDialogOpen,
    backgroundColor,
    isControlsDisabled,
    DROPDOWN_OPTIONS,
    handleOpenDrawer,
    handleCloseDrawer,
    handleOpenDialog,
    handleCloseDialog,
    handleBackgroundColorChange,
    handleDisableControlsChange,
  } = useCommonComponentsService();

  return (
    <Box
      className={classnames(
        styles.baseComponentsBlock,
        backgroundColor === Light && styles.lightBackground,
        className
      )}
    >
      <Typography variant='h5' className={styles.title}>
        Common Components
      </Typography>

      <Box className={styles.componentsGrid}>
        <Box className={styles.componentItem}>
          <Input
            inputType={EInputType.WithLabel}
            label='Common Input'
            placeholder='Enter text...'
            tooltip='Type some text...'
            disabled={isControlsDisabled}
          />

          <Dropdown
            dropdownType={EDropdownType.WithLabel}
            label='Common Dropdown'
            options={DROPDOWN_OPTIONS}
            placeholder='Select option...'
            tooltip='Select from the list...'
            disabled={isControlsDisabled}
          />
        </Box>

        <DrawerAndDialogBlock
          isControlsDisabled={isControlsDisabled}
          isDrawerOpen={isDrawerOpen}
          isDialogOpen={isDialogOpen}
          handleOpenDrawer={handleOpenDrawer}
          handleCloseDrawer={handleCloseDrawer}
          handleOpenDialog={handleOpenDialog}
          handleCloseDialog={handleCloseDialog}
        />

        <ChangeBackground
          backgroundColor={backgroundColor}
          isControlsDisabled={isControlsDisabled}
          handleBackgroundColorChange={handleBackgroundColorChange}
        />

        <Box className={styles.componentItem}>
          <Typography className={styles.componentLabel}>
            Controls access
          </Typography>

          <Checkbox
            checkboxType={ECheckboxType.WithLabel}
            label='Disable controls'
            checked={isControlsDisabled}
            onChange={handleDisableControlsChange}
          />
        </Box>
      </Box>
    </Box>
  );
};
