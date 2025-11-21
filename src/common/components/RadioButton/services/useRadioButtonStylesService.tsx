import { useTheme } from '@mui/material/styles';
import {
  ERadioButtonColor,
  ERadioButtonType,
} from '../../../types/radioButton.types';
import { ECommonSize } from '../../../types/common.types';

export function useRadioButtonStylesService() {
  const { Small, Medium } = ECommonSize;
  const { Primary, Secondary, Error } = ERadioButtonColor;

  const theme = useTheme();

  const sizeStyles = {
    [Small]: {
      padding: theme.spacing(0.5),
      fontSize: theme.typography.caption.fontSize,
      '& svg': {
        width: 18,
        height: 18,
      },
    },
    [Medium]: {
      padding: theme.spacing(0.75),
      fontSize: theme.typography.body2.fontSize,
      '& svg': {
        width: 20,
        height: 20,
      },
    },
  };

  const colorStyles = {
    [Primary]: {
      color: theme.palette.text.secondary,
      '&.Mui-checked': {
        color: theme.palette.primary.main,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
    },
    [Secondary]: {
      color: theme.palette.text.secondary,
      '&.Mui-checked': {
        color: theme.palette.secondary.main,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
    },
    [Error]: {
      color: theme.palette.text.secondary,
      '&.Mui-checked': {
        color: theme.palette.error.main,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
    },
  };

  const typeStyles = {
    [ERadioButtonType.WithLabel]: {
      marginRight: theme.spacing(1),
    },
  };

  return {
    sizeStyles,
    colorStyles,
    typeStyles,
  };
}
