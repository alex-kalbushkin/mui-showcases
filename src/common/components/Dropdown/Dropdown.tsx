import {
  SelectProps as MuiSelectProps,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from '@mui/material';
import classnames from 'classnames';
import { ReactNode, useState } from 'react';
import {
  EDropdownColor,
  EDropdownType,
  EDropdownVariant,
  TDropdownChangeEvent,
} from '../../types/dropdown.types';
import { ETooltipPlacement } from '../../types/tooltip.types';
import { TooltipWithChild } from '../TooltipWithChild/TooltipWithChild';

import styles from './Dropdown.module.scss';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';

export interface IDropdownOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface IDropdownProps
  extends Omit<MuiSelectProps, 'size' | 'variant' | 'color'> {
  dropdownSize?: TSmallOrMediumSize;
  dropdownVariant?: EDropdownVariant;
  dropdownColor?: EDropdownColor;
  dropdownType?: EDropdownType;
  options: IDropdownOption[];
  label?: string;
  placeholder?: string;
  tooltip?: string;
  tooltipDelayTime?: number;
  tooltipPlacement?: ETooltipPlacement;
  additionalChangeHandler?: (
    event: TDropdownChangeEvent,
    child?: ReactNode
  ) => Promise<void> | void;
}

export const Dropdown = ({
  dropdownSize = ECommonSize.Medium,
  dropdownVariant = EDropdownVariant.Outlined,
  dropdownColor = EDropdownColor.Primary,
  dropdownType = EDropdownType.Default,
  options,
  label,
  placeholder,
  className = '',
  tooltip,
  tooltipDelayTime,
  tooltipPlacement = ETooltipPlacement.Bottom,
  additionalChangeHandler,
  ...muiProps
}: IDropdownProps) => {
  const [internalValue, setInternalValue] = useState<string>('');
  const isControlled = muiProps.value !== undefined;
  const value = isControlled ? muiProps.value ?? '' : internalValue;

  const { Small, Medium } = ECommonSize;
  const { Outlined, Filled, Standard } = EDropdownVariant;
  const { Primary, Secondary, Error } = EDropdownColor;
  const { WithLabel } = EDropdownType;

  const dropdownCalculatedClassnames: Record<string, boolean> = {
    [styles.small]: dropdownSize === Small,
    [styles.medium]: dropdownSize === Medium,
    [styles.outlined]: dropdownVariant === Outlined,
    [styles.filled]: dropdownVariant === Filled,
    [styles.standard]: dropdownVariant === Standard,
    [styles.primary]: dropdownColor === Primary,
    [styles.secondary]: dropdownColor === Secondary,
    [styles.error]: dropdownColor === Error,
    [styles.withLabel]: dropdownType === WithLabel,
  };

  return (
    <FormControl
      className={styles.formControl}
      variant={dropdownVariant}
      size={dropdownSize}
      fullWidth
    >
      {label && dropdownType === WithLabel && (
        <InputLabel
          className={styles.inputLabel}
          sx={{
            color: (theme) => theme.palette.text.secondary,
          }}
        >
          {label}
        </InputLabel>
      )}

      <TooltipWithChild
        tooltip={tooltip}
        tooltipDelayTime={tooltipDelayTime}
        tooltipPlacement={tooltipPlacement}
      >
        <Select
          {...muiProps}
          variant={dropdownVariant}
          color={dropdownColor}
          size={dropdownSize}
          value={value}
          className={classnames(
            styles.customDropdown,
            dropdownCalculatedClassnames,
            className
          )}
          onChange={(event, child) => {
            const newValue = event.target.value as string;

            if (!isControlled) {
              setInternalValue(newValue);
            }

            muiProps.onChange?.(event, child);
            additionalChangeHandler?.(event, child);
          }}
        >
          {placeholder && (
            <MenuItem value='' disabled>
              {placeholder}
            </MenuItem>
          )}
          {options.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </TooltipWithChild>
    </FormControl>
  );
};
