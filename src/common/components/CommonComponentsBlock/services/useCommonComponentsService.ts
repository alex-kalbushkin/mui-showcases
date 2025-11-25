import { useState } from 'react';
import { ECommonTheme } from '../../../types/common.types';
import { IDropdownOption } from '../../../types/dropdown.types';

export function useCommonComponentsService() {
  const { Dark } = ECommonTheme;

  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isDialogOpen, setDialogOpen] = useState(false);

  const [backgroundColor, setBackgroundColor] = useState<ECommonTheme>(Dark);
  const [isControlsDisabled, setControlsDisabled] = useState(false);

  const handleOpenDrawer = () => {
    setDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setDrawerOpen(false);
  };

  const handleOpenDialog = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleBackgroundColorChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setBackgroundColor(event.target.value as ECommonTheme);
  };

  const handleDisableControlsChange = (
    _event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => {
    setControlsDisabled(checked);
  };

  const DROPDOWN_OPTIONS: IDropdownOption[] = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  return {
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
  };
}
