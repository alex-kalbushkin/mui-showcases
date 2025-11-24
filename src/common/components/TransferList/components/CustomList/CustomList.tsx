import {
  Box,
  Card,
  Checkbox,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Paper,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { TSmallOrMediumSize } from '../../../../types/common.types';
import {
  ETransferListColor,
  ETransferListVariant,
  ITransferListItem,
} from '../../../../types/transferList.types';
import { useTransferListStylesService } from '../../services/useTransferListStylesService';

import styles from '../../TransferList.module.scss';

interface ICustomListProps {
  title: string;
  items: ITransferListItem[];
  checkedItems: ITransferListItem[];
  transferListVariant: ETransferListVariant;
  transferListColor: ETransferListColor;
  transferListSize: TSmallOrMediumSize;
  handleToggle: (value: ITransferListItem) => () => void;
  handleToggleAll: (items: ITransferListItem[]) => () => void;
  numberOfChecked: (items: ITransferListItem[]) => number;
}

export const CustomList = ({
  title,
  items,
  checkedItems,
  transferListVariant,
  transferListColor,
  transferListSize,
  handleToggle,
  handleToggleAll,
  numberOfChecked,
}: ICustomListProps) => {
  const theme = useTheme();

  const { sizeStyles, colorStyles, variantStyles } =
    useTransferListStylesService();

  return (
    <Box sx={{ width: { xs: '100%', sm: '45%' } }}>
      <Card>
        <Paper
          className={styles.listPaper}
          sx={{
            ...variantStyles[transferListVariant],
          }}
        >
          <Box className={styles.listHeader}>
            <Checkbox
              onClick={handleToggleAll(items)}
              checked={
                items.length > 0 && numberOfChecked(items) === items.length
              }
              indeterminate={
                numberOfChecked(items) !== items.length &&
                numberOfChecked(items) > 0
              }
              disabled={items.length === 0}
              slotProps={{
                input: {
                  'aria-label': `all ${title} selected`,
                },
              }}
              color={transferListColor}
              size={transferListSize}
            />
            <Box
              component='span'
              sx={{
                color: theme.palette.text.primary,
                fontSize: theme.typography.body2.fontSize,
                fontWeight: 600,
              }}
            >
              {title}
            </Box>
          </Box>
          <List
            dense
            component='div'
            role='list'
            className={styles.list}
            sx={{
              ...sizeStyles[transferListSize],
              ...colorStyles[transferListColor],
            }}
          >
            {items.map((item) => {
              const labelId = `transfer-list-item-${item.id}-label`;
              const isChecked =
                checkedItems.findIndex((i) => i.id === item.id) !== -1;

              return (
                <ListItem key={item.id} role='listitem' disablePadding>
                  <ListItemButton
                    onClick={handleToggle(item)}
                    disabled={item.disabled}
                  >
                    <ListItemIcon>
                      <Checkbox
                        checked={isChecked}
                        tabIndex={-1}
                        disableRipple
                        slotProps={{
                          input: {
                            'aria-labelledby': labelId,
                          },
                        }}
                        color={transferListColor}
                        size={transferListSize}
                      />
                    </ListItemIcon>
                    <ListItemText
                      id={labelId}
                      primary={item.label}
                      sx={{
                        color: theme.palette.text.primary,
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Paper>
      </Card>
    </Box>
  );
};
