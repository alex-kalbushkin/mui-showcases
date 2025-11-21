import { AppBar, Box, Toolbar, Typography } from '@mui/material';
import { useState } from 'react';
import { Button } from '../Button/Button';
import { EButtonVariant } from '../../types/button.types';
import { ECommonSize } from '../../types/common.types';
import { HOVER_OVERLAY_LIGHT } from '../../styles/colors.constants';

const NAVIGATION_TITLE = 'MUI Components Showcases';

const NAVIGATION_ITEMS: INavigationItem[] = [
  { label: 'Home', anchor: '#home' },
  { label: 'Layout', anchor: '#layout' },
  { label: 'Forms', anchor: '#forms' },
  { label: 'Data Display', anchor: '#data-display' },
  { label: 'Feedback', anchor: '#feedback' },
  { label: 'Theme', anchor: '#theme' },
];

interface INavigationItem {
  label: string;
  anchor: string;
}

export const Navigation = () => {
  const [activeAnchor, setActiveAnchor] = useState<string>(
    NAVIGATION_ITEMS[0].anchor
  );

  const handleAnchorClick = (anchor: string) => {
    return (event: React.MouseEvent<HTMLButtonElement>) => {
      event.preventDefault();
      setActiveAnchor(anchor);
      const element = document.querySelector(anchor);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
  };

  return (
    <AppBar
      position='static'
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
          {NAVIGATION_ITEMS.map((item) => (
            <Button
              key={item.anchor}
              buttonVariant={EButtonVariant.Text}
              buttonSize={ECommonSize.Medium}
              onClick={handleAnchorClick(item.anchor)}
              sx={{
                margin: 0,
                textTransform: 'none',
                fontWeight: 400,
                padding: '8px 16px',
                minWidth: 'auto',
                borderRadius: 0,
                color: (theme) => theme.palette.text.primary,
                ...(activeAnchor === item.anchor && {
                  backgroundColor: (theme) => theme.palette.background.paper,
                }),
                '&:hover': {
                  backgroundColor: HOVER_OVERLAY_LIGHT,
                },
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
