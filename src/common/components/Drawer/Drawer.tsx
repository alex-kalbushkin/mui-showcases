import {
  DrawerProps as MuiDrawerProps,
  Drawer as MuiDrawer,
  Box,
  IconButton,
  Typography,
  Button,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import classnames from 'classnames';
import {
  EDrawerActionColor,
  EDrawerActionVariant,
  EDrawerAnchor,
  EDrawerVariant,
  IDrawerAction,
} from '../../types/drawer.types';

import styles from './Drawer.module.scss';

interface IDrawerProps extends Omit<MuiDrawerProps, 'anchor' | 'variant'> {
  drawerAnchor?: EDrawerAnchor;
  drawerVariant?: EDrawerVariant;
  title?: string;
  contentText?: string;
  actions?: IDrawerAction[];
  showCloseButton?: boolean;
  className?: string;
  paperClassName?: string;
  onClose?: () => void;
}

export const Drawer = ({
  drawerAnchor = EDrawerAnchor.Left,
  drawerVariant = EDrawerVariant.Temporary,
  title,
  contentText,
  actions = [],
  showCloseButton = true,
  className = '',
  paperClassName = '',
  children,
  open,
  onClose,
  ...muiProps
}: IDrawerProps) => {
  const { Primary } = EDrawerActionColor;
  const { Outlined } = EDrawerActionVariant;

  const handleClose = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <MuiDrawer
      {...muiProps}
      open={open}
      onClose={handleClose}
      anchor={drawerAnchor}
      variant={drawerVariant}
      className={classnames(styles.drawerContainer, className)}
      slotProps={{
        paper: {
          className: classnames(styles.drawerPaper, paperClassName),
        },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
        }}
      >
        {(title || showCloseButton) && (
          <Box className={styles.drawerHeader}>
            {title && (
              <Typography className={styles.titleText}>{title}</Typography>
            )}
            {showCloseButton && (
              <IconButton
                onClick={handleClose}
                className={styles.closeButton}
                aria-label='close drawer'
              >
                <CloseIcon />
              </IconButton>
            )}
          </Box>
        )}

        <Box className={styles.drawerContent}>
          {contentText && <Typography>{contentText}</Typography>}
          {children}
        </Box>

        {!!actions?.length && (
          <Box className={styles.drawerActions}>
            {actions.map(({ variant, color, label, onClick }, index) => (
              <Button
                key={index}
                variant={variant || Outlined}
                color={color || Primary}
                onClick={onClick}
              >
                {label}
              </Button>
            ))}
          </Box>
        )}
      </Box>
    </MuiDrawer>
  );
};
