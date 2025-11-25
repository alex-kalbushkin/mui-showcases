import { Box } from '@mui/material';
import { RadioButton } from '../../../RadioButton/RadioButton';
import { ERadioButtonType } from '../../../../types/radioButton.types';
import { EUserType } from '../../../../types/user.types';

interface IUserTypeProps {
  userType: EUserType;
  setUserType: (userType: EUserType) => void;
}

export const UserType = ({ userType, setUserType }: IUserTypeProps) => {
  const { Individual, Business } = EUserType;
  const { WithLabel } = ERadioButtonType;

  return (
    <Box
      sx={{
        display: 'flex',
        gap: 2,
      }}
    >
      <RadioButton
        radioButtonType={WithLabel}
        label={Individual}
        name='userType'
        checked={userType === Individual}
        onChange={(_, checked) => {
          if (checked) {
            setUserType(Individual);
          }
        }}
      />
      <RadioButton
        radioButtonType={WithLabel}
        label={Business}
        name='userType'
        checked={userType === Business}
        onChange={(_, checked) => {
          if (checked) {
            setUserType(Business);
          }
        }}
      />
    </Box>
  );
};
