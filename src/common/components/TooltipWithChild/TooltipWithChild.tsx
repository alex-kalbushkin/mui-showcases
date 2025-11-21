import MuiTooltip from '@mui/material/Tooltip';
import { Box } from '@mui/material';
import { ReactNode } from 'react';
import { ETooltipPlacement } from '../../types/tooltip.types';

interface ITooltipWithChildProps {
  tooltip?: string;
  tooltipDelayTime?: number;
  tooltipPlacement?: ETooltipPlacement;
  children: ReactNode;
}

export const TooltipWithChild = ({
  tooltip,
  tooltipDelayTime = 500,
  tooltipPlacement = ETooltipPlacement.Bottom,
  children,
}: ITooltipWithChildProps) => {
  return (
    <MuiTooltip
      title={tooltip || ''}
      aria-label={tooltip}
      disableHoverListener={!tooltip}
      enterDelay={tooltipDelayTime}
      placement={tooltipPlacement}
    >
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
        }}
      >
        {children}
      </Box>
    </MuiTooltip>
  );
};
