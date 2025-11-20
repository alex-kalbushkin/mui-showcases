import { useTheme } from '@mui/material/styles';
import { ECheckboxColor, ECheckboxType } from '../../../types/checkbox.types';
import { ECommonSize } from '../../../types/common.types';

export function useCheckboxStylesService() {
  const { Small, Medium, Large } = ECommonSize;
  const { Primary, Secondary, Error, Default } = ECheckboxColor;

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
    [Large]: {
      padding: theme.spacing(1),
      fontSize: theme.typography.body1.fontSize,
      '& svg': {
        width: 24,
        height: 24,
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
    [Default]: {
      color: theme.palette.text.secondary,
      '&.Mui-checked': {
        color: theme.palette.primary.main,
      },
      '&:hover': {
        backgroundColor: theme.palette.action.hover,
      },
    },
  };

  const typeStyles = {
    [ECheckboxType.WithLabel]: {
      marginRight: theme.spacing(1),
    },
  };

  return {
    sizeStyles,
    colorStyles,
    typeStyles,
  };
}
