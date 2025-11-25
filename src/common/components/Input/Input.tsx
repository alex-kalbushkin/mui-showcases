import {
  TextFieldProps as MuiTextFieldProps,
  TextField,
  FormControl,
} from '@mui/material';
import classnames from 'classnames';
import {
  EInputColor,
  EInputType,
  EInputVariant,
  TInputChangeEvent,
} from '../../types/input.types';
import { ETooltipPlacement } from '../../types/tooltip.types';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';
import { TooltipWithChild } from '../TooltipWithChild/TooltipWithChild';

import styles from './Input.module.scss';

interface IInputProps
  extends Omit<MuiTextFieldProps, 'size' | 'variant' | 'color'> {
  inputSize?: TSmallOrMediumSize;
  inputVariant?: EInputVariant;
  inputColor?: EInputColor;
  inputType?: EInputType;
  label?: string;
  placeholder?: string;
  tooltip?: string;
  tooltipDelayTime?: number;
  tooltipPlacement?: ETooltipPlacement;
  additionalChangeHandler?: (event: TInputChangeEvent) => Promise<void> | void;
}

export const Input = ({
  inputSize = ECommonSize.Medium,
  inputVariant = EInputVariant.Outlined,
  inputColor = EInputColor.Primary,
  inputType = EInputType.Default,
  label,
  placeholder,
  className = '',
  tooltip = '',
  tooltipDelayTime,
  tooltipPlacement = ETooltipPlacement.Bottom,
  additionalChangeHandler,
  ...muiProps
}: IInputProps) => {
  const { Small, Medium } = ECommonSize;
  const { Filled } = EInputVariant;
  const { Primary, Secondary, Error } = EInputColor;
  const { WithLabel } = EInputType;

  const inputCalculatedClassnames: Record<string, boolean> = {
    [styles.small]: inputSize === Small,
    [styles.medium]: inputSize === Medium,
    [styles.filled]: inputVariant === Filled,
    [styles.primary]: inputColor === Primary,
    [styles.secondary]: inputColor === Secondary,
    [styles.error]: inputColor === Error,
    [styles.withLabel]: inputType === WithLabel,
  };

  const handleChange = (event: TInputChangeEvent) => {
    muiProps.onChange?.(event);
    additionalChangeHandler?.(event);
  };

  return (
    <FormControl
      className={styles.formControl}
      variant={inputVariant}
      size={inputSize}
      fullWidth
    >
      <TooltipWithChild
        tooltip={tooltip}
        tooltipDelayTime={tooltipDelayTime}
        tooltipPlacement={tooltipPlacement}
      >
        <TextField
          {...muiProps}
          variant={inputVariant}
          color={inputColor}
          size={inputSize}
          fullWidth
          label={label && inputType === WithLabel ? label : undefined}
          placeholder={placeholder}
          className={classnames(
            styles.customInput,
            inputCalculatedClassnames,
            className
          )}
          onChange={handleChange}
        />
      </TooltipWithChild>
    </FormControl>
  );
};
