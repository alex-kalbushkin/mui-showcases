import {
  TextFieldProps as MuiTextFieldProps,
  TextField,
  FormControl,
} from '@mui/material';
import MuiTooltip from '@mui/material/Tooltip';
import classnames from 'classnames';
import {
  EInputColor,
  EInputType,
  EInputVariant,
  TInputChangeEvent,
} from '../../types/input.types';
import { ETooltipPlacement } from '../../types/tooltip.types';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';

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

  return (
    <FormControl
      className={styles.formControl}
      variant={inputVariant}
      size={inputSize}
    >
      <MuiTooltip
        title={tooltip}
        aria-label={tooltip}
        disableHoverListener={!tooltip}
        enterDelay={tooltipDelayTime || 500}
        placement={tooltipPlacement || ETooltipPlacement.Bottom}
      >
        <div className={styles.inputContainer}>
          <TextField
            {...muiProps}
            variant={inputVariant}
            color={inputColor}
            size={inputSize}
            label={label && inputType === WithLabel ? label : undefined}
            placeholder={placeholder}
            className={classnames(
              styles.customInput,
              inputCalculatedClassnames,
              className
            )}
            onChange={(event) => {
              muiProps.onChange?.(event);
              additionalChangeHandler?.(event);
            }}
          />
        </div>
      </MuiTooltip>
    </FormControl>
  );
};
