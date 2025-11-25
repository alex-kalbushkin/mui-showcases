import { Box, RadioGroup, Typography } from '@mui/material';
import { RadioButton } from '../../../RadioButton/RadioButton';
import { ECommonTheme } from '../../../../types/common.types';
import { ERadioButtonType } from '../../../../types/radioButton.types';

import styles from '../../CommonComponentsBlock.module.scss';

interface IChangeBackgroundProps {
  backgroundColor: ECommonTheme;
  isControlsDisabled: boolean;
  handleBackgroundColorChange: (
    event: React.ChangeEvent<HTMLInputElement>
  ) => void;
}

export const ChangeBackground = ({
  backgroundColor,
  isControlsDisabled,
  handleBackgroundColorChange,
}: IChangeBackgroundProps) => {
  const { Dark, Light } = ECommonTheme;
  const { WithLabel } = ERadioButtonType;

  return (
    <Box className={styles.componentItem}>
      <Typography className={styles.componentLabel}>
        Change Background
      </Typography>

      <RadioGroup
        value={backgroundColor}
        onChange={handleBackgroundColorChange}
        sx={{ flexDirection: 'row', gap: 2 }}
      >
        <RadioButton
          radioButtonType={WithLabel}
          label='Default Background'
          value={Dark}
          checked={backgroundColor === Dark}
          disabled={isControlsDisabled}
        />
        <RadioButton
          radioButtonType={WithLabel}
          label='Light Background'
          value={Light}
          checked={backgroundColor === Light}
          disabled={isControlsDisabled}
        />
      </RadioGroup>
    </Box>
  );
};
