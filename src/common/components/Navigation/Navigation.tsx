import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import { Button } from '../Button/Button';
import { EButtonVariant } from '../../types/button.types';
import { ECommonSize } from '../../types/common.types';
import { HOVER_OVERLAY_LIGHT } from '../../styles/colors.constants';
import { useNavigationService } from './services/useNavigationService';

export const Navigation = () => {
  const {
    NAVIGATION_TITLE,
    NAVIGATION_ITEMS,
    activeAnchor,
    handleAnchorClick,
  } = useNavigationService();

  return (
    <AppBar
      position='fixed'
      sx={{
        boxShadow: 'none',
        backgroundColor: (theme) => theme.palette.background.default,
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
      }}
    >
      <Toolbar
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0 24px',
          minHeight: '64px',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            flexShrink: 0,
          }}
        >
          <Typography
            variant='h6'
            sx={{
              fontWeight: 600,
              fontSize: '1.25rem',
              margin: 0,
              color: (theme) => theme.palette.text.primary,
            }}
          >
            {NAVIGATION_TITLE}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 0,
            flex: 1,
            justifyContent: 'flex-end',
          }}
        >
          {NAVIGATION_ITEMS.map(({ anchor, label }) => (
            <Button
              key={anchor}
              buttonVariant={EButtonVariant.Text}
              buttonSize={ECommonSize.Medium}
              onClick={handleAnchorClick(anchor)}
              sx={{
                margin: 0,
                textTransform: 'none',
                fontWeight: 400,
                padding: '8px 16px',
                minWidth: 'auto',
                borderRadius: 0,
                color: (theme) => theme.palette.text.primary,
                ...(activeAnchor === anchor && {
                  backgroundColor: (theme) => theme.palette.background.paper,
                }),
                '&:hover': {
                  backgroundColor: HOVER_OVERLAY_LIGHT,
                },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
