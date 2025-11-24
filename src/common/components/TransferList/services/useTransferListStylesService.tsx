import { useTheme } from '@mui/material/styles';
import {
  ETransferListColor,
  ETransferListVariant,
} from '../../../types/transferList.types';
import { ECommonSize } from '../../../types/common.types';

export function useTransferListStylesService() {
  const { Small, Medium } = ECommonSize;
  const { Primary, Secondary, Default } = ETransferListColor;
  const { Standard, Outlined } = ETransferListVariant;

  const theme = useTheme();

  const sizeStyles = {
    [Small]: {
      '& .MuiListItem-root': {
        paddingTop: theme.spacing(0.5),
        paddingBottom: theme.spacing(0.5),
        fontSize: theme.typography.caption.fontSize,
      },
      '& .MuiCheckbox-root': {
        padding: theme.spacing(0.5),
      },
    },
    [Medium]: {
      '& .MuiListItem-root': {
        paddingTop: theme.spacing(1),
        paddingBottom: theme.spacing(1),
        fontSize: theme.typography.body2.fontSize,
      },
      '& .MuiCheckbox-root': {
        padding: theme.spacing(0.75),
      },
    },
  };

  const colorStyles = {
    [Primary]: {
      '& .MuiCheckbox-root': {
        color: theme.palette.text.secondary,
        '&.Mui-checked': {
          color: theme.palette.primary.main,
        },
      },
    },
    [Secondary]: {
      '& .MuiCheckbox-root': {
        color: theme.palette.text.secondary,
        '&.Mui-checked': {
          color: theme.palette.secondary.main,
        },
      },
    },
    [Default]: {
      '& .MuiCheckbox-root': {
        color: theme.palette.text.secondary,
        '&.Mui-checked': {
          color: theme.palette.primary.main,
        },
      },
    },
  };

  const variantStyles = {
    [Standard]: {
      '& .MuiPaper-root': {
        backgroundColor: theme.palette.background.paper,
      },
    },
    [Outlined]: {
      '& .MuiPaper-root': {
        backgroundColor: theme.palette.background.paper,
        border: `1px solid ${theme.palette.divider}`,
      },
    },
  };

  return {
    sizeStyles,
    colorStyles,
    variantStyles,
  };
}
