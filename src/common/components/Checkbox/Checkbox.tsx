import MuiCheckbox, {
  CheckboxProps as MuiCheckboxProps,
} from '@mui/material/Checkbox';
import MuiFormControlLabel from '@mui/material/FormControlLabel';
import MuiTooltip from '@mui/material/Tooltip';
import { useTheme } from '@mui/material/styles';
import { Box } from '@mui/material';
import { ReactNode } from 'react';
import { ECheckboxColor, ECheckboxType } from '../../types/checkbox.types';
import { ECommonSize } from '../../types/common.types';
import { ELabelPlacement } from '../../types/label.types';
import { ETooltipPlacement } from '../../types/tooltip.types';
import { useCheckboxStylesService } from './services/useCheckboxStylesService';

interface ICheckboxProps extends Omit<MuiCheckboxProps, 'size' | 'color'> {
  checkboxSize?: ECommonSize;
  checkboxColor?: ECheckboxColor;
  checkboxType?: ECheckboxType;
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

export const Checkbox = ({
  checkboxSize = ECommonSize.Medium,
  checkboxColor = ECheckboxColor.Primary,
  checkboxType = ECheckboxType.Default,
  label,
  labelPlacement = ELabelPlacement.End,
  className = '',
  tooltip,
  tooltipDelayTime,
  tooltipPlacement = ETooltipPlacement.Bottom,
  additionalChangeHandler,
  ...muiProps
}: ICheckboxProps) => {
  const theme = useTheme();

  const { WithLabel } = ECheckboxType;

  const { sizeStyles, colorStyles, typeStyles } = useCheckboxStylesService();

  const CheckboxElement = (
    <MuiTooltip
      title={tooltip}
      aria-label={tooltip}
      disableHoverListener={!tooltip}
      enterDelay={tooltipDelayTime || 500}
      placement={tooltipPlacement || ETooltipPlacement.Bottom}
    >
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        <MuiCheckbox
          {...muiProps}
          color={checkboxColor}
          size={checkboxSize}
          className={className}
          sx={{
            margin: 0,
            ...sizeStyles[checkboxSize],
            ...colorStyles[checkboxColor],
            ...(checkboxType === ECheckboxType.WithLabel
              ? typeStyles[WithLabel]
              : {}),
          }}
          onChange={(event, checked) => {
            muiProps.onChange?.(event, checked);
            additionalChangeHandler?.(event, checked);
          }}
        />
      </Box>
    </MuiTooltip>
  );

  if (checkboxType === WithLabel && label) {
    return (
      <MuiFormControlLabel
        control={CheckboxElement}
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

  return CheckboxElement;
};
