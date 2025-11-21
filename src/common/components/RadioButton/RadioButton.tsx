import MuiRadio, { RadioProps as MuiRadioProps } from '@mui/material/Radio';
import MuiFormControlLabel from '@mui/material/FormControlLabel';
import { useTheme } from '@mui/material/styles';
import { ReactNode } from 'react';
import {
  ERadioButtonColor,
  ERadioButtonType,
} from '../../types/radioButton.types';
import { ECommonSize, TSmallOrMediumSize } from '../../types/common.types';
import { ELabelPlacement } from '../../types/label.types';
import { ETooltipPlacement } from '../../types/tooltip.types';
import { TooltipWithChild } from '../TooltipWithChild/TooltipWithChild';
import { useRadioButtonStylesService } from './services/useRadioButtonStylesService';

interface IRadioButtonProps extends Omit<MuiRadioProps, 'size' | 'color'> {
  radioButtonSize?: TSmallOrMediumSize;
  radioButtonColor?: ERadioButtonColor;
  radioButtonType?: ERadioButtonType;
  label?: ReactNode;
  labelPlacement?: ELabelPlacement;
  tooltip?: string;
  tooltipDelayTime?: number;
  tooltipPlacement?: ETooltipPlacement;
  additionalChangeHandler?: (
    event: React.ChangeEvent<HTMLInputElement>,
    checked: boolean
  ) => Promise<void> | void;
}

export const RadioButton = ({
  radioButtonSize = ECommonSize.Medium,
  radioButtonColor = ERadioButtonColor.Primary,
  radioButtonType = ERadioButtonType.Default,
  label,
  labelPlacement = ELabelPlacement.End,
  className = '',
  tooltip,
  tooltipDelayTime,
  tooltipPlacement = ETooltipPlacement.Bottom,
  additionalChangeHandler,
  ...muiProps
}: IRadioButtonProps) => {
  const theme = useTheme();

  const { WithLabel } = ERadioButtonType;

  const { sizeStyles, colorStyles, typeStyles } = useRadioButtonStylesService();

  const RadioButtonElement = (
    <TooltipWithChild
      tooltip={tooltip}
      tooltipDelayTime={tooltipDelayTime}
      tooltipPlacement={tooltipPlacement}
    >
      <MuiRadio
        {...muiProps}
        color={radioButtonColor}
        size={radioButtonSize}
        className={className}
        sx={{
          margin: 0,
          ...sizeStyles[radioButtonSize],
          ...colorStyles[radioButtonColor],
          ...(radioButtonType === ERadioButtonType.WithLabel
            ? typeStyles[WithLabel]
            : {}),
        }}
        onChange={(event, checked) => {
          muiProps.onChange?.(event, checked);
          additionalChangeHandler?.(event, checked);
        }}
      />
    </TooltipWithChild>
  );

  if (radioButtonType === WithLabel && label) {
    return (
      <MuiFormControlLabel
        control={RadioButtonElement}
        label={label}
        labelPlacement={labelPlacement}
        sx={{
          margin: 0,
          color: theme.palette.text.primary,
          '& .MuiFormControlLabel-label': {
            color: theme.palette.text.primary,
            fontSize: theme.typography.body2.fontSize,
            marginLeft: theme.spacing(1),
          },
        }}
      />
    );
  }

  return RadioButtonElement;
};
